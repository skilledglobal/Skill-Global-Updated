// Changes the password of an existing user (e.g. the admin).
// Usage:  node scripts/setAdminPassword.js admin@skilledglobalusa.com NewPassword123
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import "../src/config/env.js";
import { connectDB } from "../src/config/db.js";
import { User } from "../src/models/User.js";

const [emailArg, newPassword] = process.argv.slice(2);
const email = (emailArg || "").trim().toLowerCase();

if (!email || !newPassword || newPassword.length < 8) {
  console.error(
    "Usage: node scripts/setAdminPassword.js <email> <new password (min 8 characters)>",
  );
  process.exit(1);
}

await connectDB();

try {
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user) {
    console.error(
      `No user found with email ${email}. Check the spelling, or create the admin with: npm run create-admin`,
    );
    process.exitCode = 1;
  } else {
    user.passwordHash = await bcrypt.hash(newPassword, 12);
    await user.save();
    console.log(
      `Password updated for ${email} (role: ${user.role}). Use the new password to sign in.`,
    );
  }
} finally {
  await mongoose.disconnect();
}
