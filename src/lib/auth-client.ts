import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import type { auth } from "./auth";

// A normal fetch, but it gives back an error instead of crashing
// when there is no internet.
const safeFetch: typeof fetch = async (input, init) => {
  try {
    return await fetch(input, init);
  } catch {
    return Response.json(
      { message: "Check your internet and try again" },
      { status: 503 }
    );
  }
};

// Use this in the browser: authClient.signIn, signUp, signOut, useSession.
export const authClient = createAuthClient({
  fetchOptions: { customFetchImpl: safeFetch },
  plugins: [
    inferAdditionalFields<typeof auth>(), // lets TypeScript know role and sellerStatus
    jwtClient(), // adds authClient.token() for calling our Express server
  ],
});
