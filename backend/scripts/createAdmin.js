import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import Admin from "../models/Admin.model.js";

dotenv.config();

const createAdmin = async () => {
  try {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error(
        "ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required"
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Find existing admin
    let admin = await Admin.findOne();

    if (admin) {
      admin.name = name;
      admin.email = email;
      admin.password = hashedPassword;

      await admin.save();

      console.log("✅ Admin credentials updated successfully");
      return;
    }

    // Create new admin
    await Admin.create({
      name,
      email,
      password: hashedPassword,
    });

    console.log("✅ Admin created successfully");
  } catch (error) {
    console.error("❌ Failed to create/update admin:", error.message);
  }
};

export default createAdmin;