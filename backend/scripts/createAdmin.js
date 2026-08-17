import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Admin from "../models/Admin.model.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();

    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error(
        "ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required in .env"
      );
    }

    // Check if admin with this email already exists
    let admin = await Admin.findOne({ email });

    const hashedPassword = await bcrypt.hash(password, 10);

    if (admin) {
      // Update existing admin
      admin.name = name;
      admin.email = email;
      admin.password = hashedPassword;

      await admin.save();

      console.log("Admin updated successfully");
      return;
    }

    // If email is changed, check whether there is already
    // an existing admin account
    const existingAdmin = await Admin.findOne();

    if (existingAdmin) {
      existingAdmin.name = name;
      existingAdmin.email = email;
      existingAdmin.password = hashedPassword;

      await existingAdmin.save();

      console.log("Admin credentials updated successfully");
      return;
    }

    // Create new admin if no admin exists
    await Admin.create({
      name,
      email,
      password: hashedPassword,
    });

    console.log("Admin created successfully");
  } catch (error) {
    console.error("Failed to create/update admin:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

createAdmin();