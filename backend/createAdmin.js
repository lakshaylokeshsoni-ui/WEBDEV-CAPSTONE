
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "admin@societyhub.com";
    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("Admin account already exists!");
      process.exit(0);
    }

    const admin = await User.create({
      name: "Society Admin",
      email,
      password: await bcrypt.hash("Admin@12345", 12),
      role: "admin",
      flat: ""
    });

    console.log("Admin created successfully!");
    console.log("Email:", admin.email);
    console.log("Password: Admin@12345");

    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

createAdmin();
