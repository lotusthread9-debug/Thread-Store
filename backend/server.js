import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import categoryRoutes from "./routes/category.routes.js"
import productRoutes from "./routes/product.routes.js"
import reviewRoutes from "./routes/review.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import createAdmin from "./scripts/createAdmin.js"

dotenv.config()

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/categories", categoryRoutes)
app.use("/api/products", productRoutes)
app.use("/api/reviews", reviewRoutes)
app.use("/api/admin", adminRoutes)

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Thread Store API is running",
  })
})

const PORT = process.env.PORT || 5000

const startServer = async () => {
  await connectDB()

  await createAdmin()

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`)
  })
}

startServer()