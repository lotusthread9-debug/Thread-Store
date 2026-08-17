import dotenv from "dotenv"
import bcrypt from "bcryptjs"
import mongoose from "mongoose"

import connectDB from "../config/db.js"
import Admin from "../models/Admin.model.js"

dotenv.config()

const createAdmin = async () => {
  try {
    await connectDB()

    const name = process.env.ADMIN_NAME
    const email = process.env.ADMIN_EMAIL
    const password = process.env.ADMIN_PASSWORD

    if (!name || !email || !password) {
      throw new Error(
        "ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required in .env"
      )
    }

    const existingAdmin = await Admin.findOne({
      email: email.toLowerCase(),
    })

    if (existingAdmin) {
      console.log("Admin already exists")
      return
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await Admin.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    })

    console.log("Admin created successfully")
  } catch (error) {
    console.error("Failed to create admin:", error.message)
  } finally {
    await mongoose.connection.close()
  }
}

createAdmin()