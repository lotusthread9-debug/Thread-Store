import mongoose from "mongoose"
import Category from "../models/Category.model.js"
import cloudinary from "../config/cloudinary.js"
import uploadToCloudinary from "../utils/uploadToCloudinary.js"

// CREATE CATEGORY
export const createCategory = async (req, res) => {
  try {
    console.log("Request body:", req.body)
    console.log("Request file:", req.file)

    const { name, description } = req.body

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      })
    }

    const existingCategory = await Category.findOne({
      name: name.trim(),
    })

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category already exists",
      })
    }

    let image = {
      url: "",
      publicId: "",
    }

    if (req.file) {
      try {
        console.log("Uploading to Cloudinary...")
        const result = await uploadToCloudinary(
          req.file.buffer,
          "thread-store/categories"
        )
        image = {
          url: result.secure_url,
          publicId: result.public_id,
        }
      } catch (uploadError) {
        console.error("Cloudinary upload error:", uploadError)
        return res.status(500).json({
          success: false,
          message: "Failed to upload image to Cloudinary",
          error: uploadError.message,
        })
      }
    }

    const category = await Category.create({
      name: name.trim(),
      description,
      image,
    })

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    })
  } catch (error) {
    console.error("CREATE CATEGORY ERROR:", error)

    res.status(500).json({
      success: false,
      message: "Failed to create category",
      error: error.message,
    })
  }
}

// GET ALL CATEGORIES
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({
      isActive: true,
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    })
  } catch (error) {
    console.error("GET CATEGORIES ERROR:", error)

    res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
      error: error.message,
    })
  }
}

// GET SINGLE CATEGORY
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id)

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      })
    }

    res.status(200).json({
      success: true,
      category,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch category",
      error: error.message,
    })
  }
}

// UPDATE CATEGORY
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params
    const { name, description, isActive } = req.body

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      })
    }

    const category = await Category.findById(id)

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      })
    }

    if (name !== undefined) {
      const existingCategory = await Category.findOne({
        name: name.trim(),
        _id: { $ne: id },
      })

      if (existingCategory) {
        return res.status(409).json({
          success: false,
          message: "Category name already exists",
        })
      }

      category.name = name.trim()
    }

    if (description !== undefined) {
      category.description = description
    }

    if (isActive !== undefined) {
      category.isActive = isActive
    }

    // New image uploaded
    if (req.file) {
      // Delete old Cloudinary image
      if (category.image?.publicId) {
        try {
          await cloudinary.uploader.destroy(
            category.image.publicId
          )
        } catch (cloudinaryError) {
          console.error(
            "Old category image deletion failed:",
            cloudinaryError.message
          )
        }
      }

      // Upload new image
      const result = await uploadToCloudinary(
        req.file.buffer,
        "thread-store/categories"
      )

      category.image = {
        url: result.secure_url,
        publicId: result.public_id,
      }
    }

    await category.save()

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update category",
      error: error.message,
    })
  }
}

// DELETE CATEGORY
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      })
    }

    const category = await Category.findById(id)

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      })
    }

    // Delete image from Cloudinary
    if (category.image?.publicId) {
      try {
        await cloudinary.uploader.destroy(
          category.image.publicId
        )
      } catch (cloudinaryError) {
        console.error(
          "Category image deletion failed:",
          cloudinaryError.message
        )
      }
    }

    // Soft delete
    category.isActive = false
    await category.save()

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete category",
      error: error.message,
    })
  }
}