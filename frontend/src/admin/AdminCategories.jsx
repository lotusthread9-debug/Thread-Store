import { useEffect, useState } from "react"

const API_URL = import.meta.env.VITE_API_URL

const AdminCategories = () => {
  const [categories, setCategories] = useState([])

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const token = localStorage.getItem("adminToken")

  // FETCH CATEGORIES
  const fetchCategories = async () => {
    try {
      setFetching(true)

      const response = await fetch(
        `${API_URL}/api/categories`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch categories")
      }

      setCategories(data.categories || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  // RESET FORM
  const resetForm = () => {
    setName("")
    setDescription("")
    setImage(null)
    setImagePreview(null)
    setEditingId(null)

    const fileInput = document.getElementById("category-image")

    if (fileInput) {
      fileInput.value = ""
    }
  }

  // HANDLE FILE CHANGE WITH PREVIEW
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  // CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError("")
    setMessage("")

    try {
      const formData = new FormData()

      formData.append("name", name)
      formData.append("description", description)

      if (image) {
        formData.append("image", image)
      }

      const url = editingId
        ? `${API_URL}/api/categories/${editingId}`
        : `${API_URL}/api/categories`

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
        throw new Error(
          data.message || "Something went wrong"
        )
      }

      setMessage(
        editingId
          ? "Category updated successfully."
          : "Category created successfully."
      )

      resetForm()
      fetchCategories()
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  // EDIT
  const handleEdit = (category) => {
    setEditingId(category._id)
    setName(category.name)
    setDescription(category.description || "")
    setImage(null)

    const existingUrl = typeof category.image === "string"
      ? category.image
      : category.image?.url
    setImagePreview(existingUrl || null)

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  // DELETE
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    )

    if (!confirmed) return

    try {
      setError("")
      setMessage("")

      const response = await fetch(
        `${API_URL}/api/categories/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete category"
        )
      }

      setMessage("Category deleted successfully.")

      fetchCategories()
    } catch (error) {
      setError(error.message)
    }
  }

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (cat.description && cat.description.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-stone-50/50 font-sans antialiased text-stone-800">

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-700">
                Thread Store Admin
              </p>
              <h1 className="text-lg font-bold text-stone-900">
                Category Management
              </h1>
            </div>
          </div>

          <button
            onClick={() => {
              window.location.href = "/admin/dashboard"
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 shadow-sm transition-all hover:bg-stone-50 hover:text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 active:scale-[0.98]"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Dashboard
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">

        {/* Global Feedback Banners */}
        {error && (
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-700 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <svg className="h-5 w-5 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
            <button onClick={() => setError("")} className="text-red-400 hover:text-red-600">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {message && (
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-800 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <svg className="h-5 w-5 shrink-0 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{message}</span>
            </div>
            <button onClick={() => setMessage("")} className="text-emerald-500 hover:text-emerald-700">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">

          {/* FORM SECTION */}
          <section className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm transition-all hover:shadow-md">

              <div className="mb-6 flex items-center justify-between border-b border-stone-100 pb-4">
                <div>
                  <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    {editingId ? "Mode: Editing" : "Mode: Creation"}
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-stone-900">
                    {editingId ? "Update Category" : "Add New Category"}
                  </h2>
                </div>
                {editingId && (
                  <button
                    onClick={resetForm}
                    className="text-xs font-semibold text-stone-500 hover:text-stone-800 hover:underline"
                  >
                    Clear Form
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                    Category Name <span className="text-amber-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Embroidery Thread"
                    required
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2.5 text-sm text-stone-900 transition-all placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-amber-500/10"
                  />
                </div>

                {/* Image */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                    Category Image
                  </label>

                  <div className="flex gap-4">
                    {imagePreview ? (
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-stone-50 text-stone-400">
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}

                    <div className="flex-1">
                      <input
                        id="category-image"
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/jpg"
                        onChange={handleImageChange}
                        className="w-full text-xs text-stone-500 file:mr-3 file:rounded-xl file:border-0 file:bg-amber-50 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-amber-700 hover:file:bg-amber-100"
                      />
                      <p className="mt-1 text-[11px] text-stone-400">
                        Supports JPG, PNG, WEBP up to 5MB.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Brief details about what fits in this category..."
                    rows="3"
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2.5 text-sm text-stone-900 transition-all placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-amber-500/10"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-stone-800 focus:outline-none focus:ring-4 focus:ring-stone-900/10 disabled:opacity-50 active:scale-[0.98]"
                  >
                    {loading ? (
                      <>
                        <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <span>{editingId ? "Update Category" : "Save Category"}</span>
                    )}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-600 transition-all hover:bg-stone-50 hover:text-stone-900 active:scale-[0.98]"
                    >
                      Cancel
                    </button>
                  )}
                </div>

              </form>
            </div>
          </section>

          {/* CATEGORY LIST SECTION */}
          <section className="lg:col-span-7">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-stone-900">
                  Store Categories
                </h2>
                <p className="text-xs text-stone-500">
                  Showing {filteredCategories.length} of {categories.length} item(s)
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative min-w-55">
                <input
                  type="text"
                  placeholder="Filter categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 bg-white pl-9 pr-4 py-2 text-xs text-stone-900 shadow-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
                <svg className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {fetching ? (
              <div className="flex min-h-75 flex-col items-center justify-center rounded-3xl border border-stone-200/80 bg-white p-8 text-center">
                <svg className="h-8 w-8 animate-spin text-amber-600" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <p className="mt-3 text-sm font-medium text-stone-600">Loading categories...</p>
              </div>
            ) : filteredCategories.length === 0 ? (
              <div className="flex min-h-75 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-stone-400">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <p className="mt-3 text-sm font-semibold text-stone-800">No categories found</p>
                <p className="mt-1 text-xs text-stone-500">
                  {searchQuery ? "Try altering your search term." : "Create your first category using the form."}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">

                {filteredCategories.map((category) => {
                  const imageUrl =
                    typeof category.image === "string"
                      ? category.image
                      : category.image?.url

                  const isSelected = editingId === category._id

                  return (
                    <article
                      key={category._id}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${isSelected ? "border-amber-500 ring-2 ring-amber-500/20" : "border-stone-200/80"
                        }`}
                    >
                      <div>
                        {/* Image Banner */}
                        <div className="relative aspect-video overflow-hidden bg-stone-100">
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={category.name}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-xs font-medium text-stone-400">
                              No image standard
                            </div>
                          )}

                          {isSelected && (
                            <span className="absolute right-3 top-3 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                              Editing
                            </span>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          <h3 className="font-bold text-stone-900 group-hover:text-amber-800">
                            {category.name}
                          </h3>

                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-500">
                            {category.description || "No description provided."}
                          </p>
                        </div>
                      </div>

                      {/* Controls Footer */}
                      <div className="flex items-center gap-2 border-t border-stone-100 bg-stone-50/50 p-3">
                        <button
                          onClick={() => handleEdit(category)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-white py-1.5 text-xs font-semibold text-stone-700 shadow-sm transition-all hover:bg-stone-50 hover:text-stone-900 active:scale-[0.98]"
                        >
                          <svg className="h-3.5 w-3.5 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(category._id)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-100 bg-red-50/50 py-1.5 text-xs font-semibold text-red-600 transition-all hover:bg-red-100/80 active:scale-[0.98]"
                        >
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </button>
                      </div>

                    </article>
                  )
                })}

              </div>
            )}

          </section>

        </div>

      </main>
    </div>
  )
}

export default AdminCategories