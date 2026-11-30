const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

async function run() {
  await mongoose.connect(process.env.MONGODB_URI, { dbName: "lost_and_found" });
  const email = process.env.ADMIN_EMAIL.toLowerCase();
  if (await User.findOne({ email })) {
    console.log("Admin already exists");
  } else {
    await User.create({
      name: "Admin",
      email,
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
      role: "admin",
    });
    console.log("Admin created:", email);
  }
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});