import jwt from "jsonwebtoken"

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    // Token present hai ya nahi
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Token required.",
      })
    }

    // Bearer TOKEN se actual token nikalo
    const token = authHeader.split(" ")[1]

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    )

    // User/admin information request mein attach karo
    req.user = decoded

    next()
  } catch (error) {
    console.error("AUTH ERROR:", error.message)

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    })
  }
}

export default protect