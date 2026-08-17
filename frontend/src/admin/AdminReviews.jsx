import { useEffect, useState } from "react"

const API_URL = import.meta.env.VITE_API_URL

const AdminReviews = () => {
  const [reviews, setReviews] = useState([])

  const [name, setName] = useState("")
  const [business, setBusiness] = useState("")
  const [review, setReview] = useState("")
  const [rating, setRating] = useState(5)

  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const token = localStorage.getItem("adminToken")

  // =========================
  // FETCH REVIEWS
  // =========================

  const fetchReviews = async () => {
    try {
      setFetching(true)

      const response = await fetch(
        `${API_URL}/api/reviews`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch reviews"
        )
      }

      setReviews(data.reviews || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    fetchReviews()
  }, [])

  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {
    setName("")
    setBusiness("")
    setReview("")
    setRating(5)
    setEditingId(null)
  }

  // =========================
  // CREATE / UPDATE
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError("")
    setMessage("")

    try {
      const body = {
        name,
        business,
        review,
        rating: Number(rating),
      }

      const url = editingId
        ? `${API_URL}/api/reviews/${editingId}`
        : `${API_URL}/api/reviews`

      const method = editingId ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || "Something went wrong"
        )
      }

      setMessage(
        editingId
          ? "Review updated successfully."
          : "Review created successfully."
      )

      resetForm()
      fetchReviews()
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  // =========================
  // EDIT
  // =========================

  const handleEdit = (item) => {
    setEditingId(item._id)
    setName(item.name || "")
    setBusiness(item.business || "")
    setReview(item.review || "")
    setRating(item.rating || 5)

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
      "Are you sure you want to delete this review?"
    )

    if (!confirmed) return

    try {
      setError("")
      setMessage("")

      const response = await fetch(
        `${API_URL}/api/reviews/${id}`,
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
          data.message || "Failed to delete review"
        )
      }

      setMessage("Review deleted successfully.")

      fetchReviews()
    } catch (error) {
      setError(error.message)
    }
  }

  const filteredReviews = reviews.filter(
    (item) =>
      (item.name && item.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.business && item.business.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.review && item.review.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-stone-50/50 font-sans antialiased text-stone-800">

      {/* HEADER */}
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-700">
                Thread Store Admin
              </p>
              <h1 className="text-lg font-bold text-stone-900">
                Customer Reviews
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

        {/* Global Alert Banners */}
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
                    {editingId ? "Update Review" : "Add Review"}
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

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Customer Name */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                    Customer Name <span className="text-amber-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rajesh Kumar"
                    required
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2.5 text-sm text-stone-900 transition-all placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-amber-500/10"
                  />
                </div>

                {/* Business / Role */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                    Business / Role <span className="text-amber-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="Wholesale Buyer"
                    required
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2.5 text-sm text-stone-900 transition-all placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-amber-500/10"
                  />
                </div>

                {/* Rating Selector */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                    Rating
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50/50 p-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className={`flex h-9 flex-1 items-center justify-center rounded-lg text-sm font-semibold transition-all ${Number(rating) >= star
                            ? "bg-amber-500 text-white shadow-xs"
                            : "bg-white text-stone-400 hover:bg-stone-100"
                          }`}
                      >
                        {star} ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                    Review Content <span className="text-amber-600">*</span>
                  </label>
                  <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Write customer review..."
                    rows="4"
                    required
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
                      <span>{editingId ? "Update Review" : "Add Review"}</span>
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

          {/* REVIEW LIST SECTION */}
          <section className="lg:col-span-7">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-stone-900">
                  Published Reviews
                </h2>
                <p className="text-xs text-stone-500">
                  Showing {filteredReviews.length} of {reviews.length} review(s)
                </p>
              </div>

              {/* Search Filter Input */}
              <div className="relative min-w-55">
                <input
                  type="text"
                  placeholder="Filter reviews..."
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
                <p className="mt-3 text-sm font-medium text-stone-600">Loading reviews...</p>
              </div>
            ) : filteredReviews.length === 0 ? (
              <div className="flex min-h-75 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-stone-400">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <p className="mt-3 text-sm font-semibold text-stone-800">No reviews found</p>
                <p className="mt-1 text-xs text-stone-500">
                  {searchQuery ? "Try altering your search term." : "Add customer testimonials using the form."}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">

                {filteredReviews.map((item) => {
                  const isSelected = editingId === item._id

                  return (
                    <article
                      key={item._id}
                      className={`group relative flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${isSelected ? "border-amber-500 ring-2 ring-amber-500/20" : "border-stone-200/80"
                        }`}
                    >
                      <div>
                        {/* Rating Stars & Badge */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-amber-500">
                            {[...Array(5)].map((_, index) => (
                              <svg
                                key={index}
                                className={`h-4 w-4 ${index < (item.rating || 5) ? "fill-amber-400 text-amber-400" : "fill-stone-200 text-stone-200"}`}
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>

                          {isSelected && (
                            <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                              Editing
                            </span>
                          )}
                        </div>

                        {/* Review Content */}
                        <p className="mt-3 text-xs leading-relaxed text-stone-600 italic">
                          "{item.review}"
                        </p>

                        {/* Customer Info */}
                        <div className="mt-4 flex items-center gap-3 border-t border-stone-100 pt-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-100 text-xs font-bold text-stone-700 uppercase">
                            {item.name ? item.name.charAt(0) : "C"}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-stone-900">
                              {item.name}
                            </p>
                            <p className="truncate text-[11px] text-stone-500">
                              {item.business}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Controls Footer */}
                      <div className="mt-4 flex items-center gap-2 border-t border-stone-100 pt-3">
                        <button
                          onClick={() => handleEdit(item)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-white py-1.5 text-xs font-semibold text-stone-700 shadow-xs transition-all hover:bg-stone-50 hover:text-stone-900 active:scale-[0.98]"
                        >
                          <svg className="h-3.5 w-3.5 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(item._id)}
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

export default AdminReviews