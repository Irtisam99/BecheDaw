import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getOAuthState } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { isStrongPassword } from "./validation";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db("bechedaw");

const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  database: mongodbAdapter(db, { client }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      prompt: "select_account",
    },
  },

  user: {
    modelName: "users", // the collection name in MongoDB
    fields: { image: "profileImage" },
    // "input: false" means nobody can change these from the browser.
    additionalFields: {
      role: {
        type: ["user", "seller", "admin"],
        required: false,
        defaultValue: "user",
        input: false,
      },
      sellerStatus: {
        type: ["pending", "approved", "rejected", "suspended"],
        required: false,
        input: false,
      },
      isBanned: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },

  hooks: {
    // Check the register form again here, because browser checks can be skipped.
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;

      const { name, password, image, role } = ctx.body ?? {};
      let message = "";

      if (!String(name ?? "").trim()) message = "Enter your name";
      else if (!image) message = "Add a profile photo";
      else if (!isStrongPassword(String(password ?? ""))) {
        message = "Use 6+ characters with an uppercase and a lowercase letter";
      } else if (role !== "user" && role !== "seller") {
        message = "Choose if you want to buy or sell";
      }

      if (message) throw new APIError("BAD_REQUEST", { message });
    }),
  },

  databaseHooks: {
    session: {
      create: {
        // Runs on every login. A banned person cannot get a new session.
        before: async (session, ctx) => {
          const user = await ctx?.context.internalAdapter.findUserById(
            session.userId
          );
          if (!user || !("isBanned" in user) || !user.isBanned) return;

          // Google login happens on Google's page, so send them back to ours.
          if (ctx?.path?.startsWith("/callback")) {
            throw ctx.redirect("/login?error=banned");
          }
          throw new APIError("FORBIDDEN", { code: "banned", message: "Banned" });
        },
      },
    },
    user: {
      create: {
        // Runs just before a new user is saved. We decide the role here,
        // so nobody can make themselves an admin or an approved seller.
        before: async (user, ctx) => {
          const googleState = await getOAuthState(); // empty for email sign up
          const chosenRole = googleState ? googleState.role : ctx?.body?.role;
          const isSeller = chosenRole === "seller";

          return {
            data: {
              ...user,
              role: isSeller ? "seller" : "user",
              sellerStatus: isSeller ? "pending" : null,
            },
          };
        },
      },
    },
  },

  plugins: [
    // Makes the token that our Express server checks.
    jwt({
      jwt: {
        definePayload: ({ user }) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          sellerStatus: user.sellerStatus,
        }),
      },
    }),
  ],
});

// Use this every time you need BetterAuth on the server.
// If the database connection was closed, connect() opens it again.
// If it is already open, connect() does nothing.
export async function getAuth() {
  await client.connect();
  return auth;
}

export type Auth = typeof auth;
export type User = Auth["$Infer"]["Session"]["user"];
