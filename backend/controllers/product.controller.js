import mongoose from "mongoose"
import Product from "../models/Product.model.js"
import Category from "../models/Category.model.js"
import cloudinary from "../config/cloudinary.js"
import uploadToCloudinary from "../utils/uploadToCloudinary.js"

// CREATE PRODUCT
export const createProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            shortDescription,
            category,
        } = req.body

        if (!name || !description || !category) {
            return res.status(400).json({
                success: false,
                message: "Name, description and category are required",
            })
        }

        if (!mongoose.Types.ObjectId.isValid(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID",
            })
        }

        const existingCategory = await Category.findOne({
            _id: category,
            isActive: true,
        })

        if (!existingCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
            })
        }

        let image = {
            url: "",
            publicId: "",
        }

        // Upload image if provided
        if (req.file) {
            const result = await uploadToCloudinary(
                req.file.buffer,
                "thread-store/products"
            )

            image = {
                url: result.secure_url,
                publicId: result.public_id,
            }
        }

        const product = await Product.create({
            name,
            description,
            shortDescription,
            category,
            image,
        })

        const populatedProduct = await product.populate("category", "name")

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product: populatedProduct,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create product",
            error: error.message,
        })
    }
}
// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({
            isActive: true,
        })
            .populate("category", "name")
            .sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            count: products.length,
            products,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch products",
            error: error.message,
        })
    }
}

// GET SINGLE PRODUCT
export const getProductById = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            })
        }

        const product = await Product.findOne({
            _id: id,
            isActive: true,
        }).populate("category", "name")

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            })
        }

        res.status(200).json({
            success: true,
            product,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch product",
            error: error.message,
        })
    }
}

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params
    const {
      name,
      description,
      shortDescription,
      category,
      isActive,
    } = req.body

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      })
    }

    const product = await Product.findById(id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      })
    }

    // Validate category if provided
    if (category) {
      if (!mongoose.Types.ObjectId.isValid(category)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category ID",
        })
      }

      const existingCategory = await Category.findOne({
        _id: category,
        isActive: true,
      })

      if (!existingCategory) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        })
      }

      product.category = category
    }

    // Update text fields only if provided
    if (name !== undefined) {
      product.name = name
    }

    if (description !== undefined) {
      product.description = description
    }

    if (shortDescription !== undefined) {
      product.shortDescription = shortDescription
    }

    if (isActive !== undefined) {
      product.isActive = isActive
    }

    // If a new image is uploaded
    if (req.file) {
      // Delete old Cloudinary image
      if (product.image?.publicId) {
        try {
          await cloudinary.uploader.destroy(product.image.publicId)
        } catch (cloudinaryError) {
          console.error(
            "Old image deletion failed:",
            cloudinaryError.message
          )
        }
      }

      // Upload new image
      const result = await uploadToCloudinary(
        req.file.buffer,
        "thread-store/products"
      )

      product.image = {
        url: result.secure_url,
        publicId: result.public_id,
      }
    }

    await product.save()

    const populatedProduct = await product.populate("category", "name")

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: populatedProduct,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update product",
      error: error.message,
    })
  }
}

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      })
    }

    const product = await Product.findById(id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      })
    }

    // Delete image from Cloudinary
    if (product.image?.publicId) {
      try {
        await cloudinary.uploader.destroy(product.image.publicId)
      } catch (cloudinaryError) {
        console.error(
          "Cloudinary image deletion failed:",
          cloudinaryError.message
        )
      }
    }

    // Soft delete product
    product.isActive = false
    await product.save()

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.message,
    })
  }
}