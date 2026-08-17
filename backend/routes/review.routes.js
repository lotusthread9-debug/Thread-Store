import express from "express"
import protect from "../middleware/auth.middleware.js"

import {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
} from "../controllers/review.controller.js"

const router = express.Router()

// Public
router.get("/", getReviews)
router.get("/:id", getReviewById)

// Admin only
router.post("/", protect, createReview)
router.put("/:id", protect, updateReview)
router.delete("/:id", protect, deleteReview)

export default router