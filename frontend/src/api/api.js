const API_URL = import.meta.env.VITE_API_URL

export const getCategories = async () => {
  const response = await fetch(`${API_URL}/api/categories`)

  if (!response.ok) {
    throw new Error("Failed to fetch categories")
  }

  const data = await response.json()

  return data.categories
}

export const getProducts = async () => {
  const response = await fetch(`${API_URL}/api/products`)

  if (!response.ok) {
    throw new Error("Failed to fetch products")
  }

  const data = await response.json()

  return data.products
}
export const getReviews = async () => {
  const response = await fetch(`${API_URL}/api/reviews`)

  if (!response.ok) {
    throw new Error("Failed to fetch reviews")
  }

  const data = await response.json()

  return data.reviews
}