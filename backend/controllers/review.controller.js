import mongoose from "mongoose"
import Review from "../models/Review.model.js"

// CREATE REVIEW
export const createReview = async (req, res) => {
  try {
    const { name, business, review, rating } = req.body

    if (!name || !review) {
      return res.status(400).json({
        success: false,
        message: "Name and review are required",
      })
    }

    const newReview = await Review.create({
      name,
      business,
      review,
      rating,
    })

    res.status(201).json({
      success: true,
      message: "Review created successfully",
      review: newReview,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create review",
      error: error.message,
    })
  }
}

// GET ALL REVIEWS
export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      isActive: true,
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch reviews",
      error: error.message,
    })
  }
}

// GET SINGLE REVIEW
export const getReviewById = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID",
      })
    }

    const review = await Review.findById(id)

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      })
    }

    res.status(200).json({
      success: true,
      review,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch review",
      error: error.message,
    })
  }
}

// UPDATE REVIEW
export const updateReview = async (req, res) => {
  try {
    const { id } = req.params
    const { name, business, review, rating, isActive } = req.body

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID",
      })
    }

    const updatedReview = await Review.findByIdAndUpdate(
      id,
      {
        name,
        business,
        review,
        rating,
        isActive,
      },
      {
        new: true,
        runValidators: true,
      }
    )

    if (!updatedReview) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      })
    }

    res.status(200).json({
      success: true,
      message: "Review updated successfully",
      review: updatedReview,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update review",
      error: error.message,
    })
  }
}

// DELETE REVIEW
export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID",
      })
    }

    const deletedReview = await Review.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    )

    if (!deletedReview) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      })
    }

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete review",
      error: error.message,
    })
  }
}