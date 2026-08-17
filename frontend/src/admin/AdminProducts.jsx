import { useEffect, useState, useRef } from "react"

const API_URL = import.meta.env.VITE_API_URL

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [image, setImage] = useState(null)

  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  const fileInputRef = useRef(null)

  // =========================
  // FETCH PRODUCTS
  // =========================

  const fetchProducts = async () => {
    try {
      setFetching(true)

      const response = await fetch(`${API_URL}/api/products`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch products")
      }

      setProducts(data.products || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setFetching(false)
    }
  }

  // =========================
  // FETCH CATEGORIES
  // =========================

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/api/categories`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch categories")
      }

      setCategories(data.categories || [])
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {
    setName("")
    setDescription("")
    setCategory("")
    setImage(null)
    setEditingId(null)
    setError("")
    setMessage("")

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // =========================
  // CREATE / UPDATE
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError("")
    setMessage("")

    const token = localStorage.getItem("adminToken")

    try {
      const formData = new FormData()

      formData.append("name", name)
      formData.append("description", description)
      formData.append("category", category)

      if (image) {
        formData.append("image", image)
      }

      const url = editingId
        ? `${API_URL}/api/products/${editingId}`
        : `${API_URL}/api/products`

      const method = editingId ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong")
      }

      setMessage(
        editingId
          ? "Product updated successfully."
          : "Product created successfully."
      )

      resetForm()
      fetchProducts()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // =========================
  // EDIT
  // =========================

  const handleEdit = (product) => {
    setError("")
    setMessage("")
    setEditingId(product._id)
    setName(product.name)
    setDescription(product.description || "")

    setCategory(
      product.category?._id || product.category || ""
    )

    setImage(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  // =========================
  // DELETE
  // =========================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    )

    if (!confirmed) return

    const token = localStorage.getItem("adminToken")

    try {
      setError("")
      setMessage("")

      const response = await fetch(`${API_URL}/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete product")
      }

      setMessage("Product deleted successfully.")
      fetchProducts()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-stone-100">

      {/* HEADER */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Thread Store
            </p>

            <h1 className="mt-1 text-xl font-bold text-stone-900">
              Manage Products
            </h1>
          </div>

          <button
            onClick={() => {
              window.location.href = "/admin/dashboard"
            }}
            className="rounded-full border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          >
            Dashboard
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">

        {/* FORM SECTION */}
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200">

          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
              {editingId ? "Edit Product" : "Add Product"}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-stone-900">
              {editingId ? "Update product" : "Create a new product"}
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-5 md:grid-cols-2"
          >

            {/* Product Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700">
                Product Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Cotton Sewing Thread"
                required
                className="w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-stone-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-stone-500"
              >
                <option value="">Select Category</option>

                {categories
                  .filter((item) => item.isActive)
                  .map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Image */}
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700">
                Product Image
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/jpg"
                onChange={(e) => setImage(e.target.files[0])}
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm"
              />

              {editingId && (
                <p className="mt-2 text-xs text-stone-400">
                  Leave empty to keep the existing image.
                </p>
              )}
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-stone-700">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe this product..."
                rows="5"
                required
                className="w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-stone-500"
              />
            </div>

            {/* Submit & Cancel Buttons */}
            <div className="flex gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-700 disabled:opacity-50"
              >
                {loading
                  ? "Saving..."
                  : editingId
                  ? "Update Product"
                  : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-stone-200 px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
              )}
            </div>

          </form>

          {/* Feedback Messages */}
          {error && (
            <div className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {message && (
            <div className="mt-5 rounded-xl bg-green-50 p-3 text-sm text-green-700">
              {message}
            </div>
          )}

        </section>

        {/* PRODUCT LIST SECTION */}
        <section className="mt-8">

          <div className="mb-5">
            <h2 className="text-2xl font-bold text-stone-900">
              Existing Products
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Manage products already present in your store.
            </p>
          </div>

          {fetching ? (
            <div className="rounded-3xl bg-white p-10 text-center text-sm text-stone-500">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-3xl bg-white p-10 text-center text-sm text-stone-500">
              No products found.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => {
                const imageUrl =
                  typeof product.image === "string"
                    ? product.image
                    : product.image?.url

                const categoryName =
                  product.category?.name || "Uncategorized"

                return (
                  <article
                    key={product._id}
                    className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200"
                  >
                    {/* Image */}
                    <div className="aspect-4/3 bg-stone-100">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-stone-400">
                          No image
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                        {categoryName}
                      </p>

                      <h3 className="mt-2 text-lg font-bold text-stone-900">
                        {product.name}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-500">
                        {product.description}
                      </p>

                      <div className="mt-5 flex gap-3">
                        <button
                          onClick={() => handleEdit(product)}
                          className="flex-1 rounded-xl border border-stone-200 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          className="flex-1 rounded-xl bg-red-50 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}

        </section>

      </main>
    </div>
  )
}

export default AdminProducts