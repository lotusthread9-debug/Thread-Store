import express from "express"
import protect from "../middleware/auth.middleware.js"
import upload from "../middleware/upload.middleware.js"

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js"

const router = express.Router()

// Public
router.get("/", getProducts)
router.get("/:id", getProductById)

// Admin only
router.post(
  "/",
  protect,
  upload.single("image"),
  createProduct
)

router.put(
  "/:id",
  protect,
  upload.single("image"),
  updateProduct
)

router.delete("/:id", protect, deleteProduct)

export default router