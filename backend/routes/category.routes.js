import express from "express"
import protect from "../middleware/auth.middleware.js"
import upload from "../middleware/upload.middleware.js"

import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js"

const router = express.Router()

// Public
router.get("/", getCategories)
router.get("/:id", getCategoryById)

// Admin only
router.post(
  "/",
  protect,
  upload.single("image"),
  createCategory
)

router.put(
  "/:id",
  protect,
  upload.single("image"),
  updateCategory
)

router.delete(
  "/:id",
  protect,
  deleteCategory
)

export default router