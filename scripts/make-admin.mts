// Gives the admin role to one account that is already registered.
// How to use it:
//   1. Register the account on the website.
//   2. Add ADMIN_EMAIL=that-email to the .env file.
//   3. Run: npm run make-admin
import { MongoClient } from "mongodb";

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const uri = process.env.MONGODB_URI;

if (!email || !uri) {
  console.error("Add ADMIN_EMAIL and MONGODB_URI to the .env file first.");
  process.exit(1);
}

const client = new MongoClient(uri);

try {
  const users = client.db("bechedaw").collection("users");

  // An admin is not a seller, so the seller status is cleared too.
  const result = await users.updateOne(
    { email },
    { $set: { role: "admin", sellerStatus: null } }
  );

  if (result.matchedCount === 0) {
    console.error(`No account found for ${email}. Register it first.`);
    process.exitCode = 1;
  } else {
    console.log(`${email} is now an admin.`);
  }
} finally {
  await client.close(); // without this, the script would never stop
}
