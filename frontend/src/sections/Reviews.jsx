import { useEffect, useState } from "react";
import { getReviews } from "../api/api";
import Reveal from "../components/Reveal";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const data = await getReviews();
        setReviews(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load reviews.");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Helper function to render star rating dynamically
  const renderStars = (rating = 5) => {
    const totalStars = 5;
    return (
      <div className="flex gap-1 text-amber-500">
        {[...Array(totalStars)].map((_, i) => (
          <svg
            key={i}
            className={`h-4 w-4 fill-current ${i < rating ? "text-amber-500" : "text-stone-300"
              }`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section id="reviews" className="bg-stone-100/80 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <Reveal>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-800">
              Customer Reviews
            </div>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              What Our Customers Say
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
              We value the trust our customers place in us and strive to
              maintain long-term relationships.
            </p>
          </div>
        </Reveal>

        {/* Skeleton Loading State */}
        {loading && (
          <div className="mt-10 flex gap-4 overflow-x-hidden py-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="w-[85%] sm:w-[45%] lg:w-[31%] shrink-0 rounded-3xl bg-white/70 p-6 shadow-sm animate-pulse h-56 border border-stone-200/60"
              />
            ))}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="my-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* Reviews Cards Carousel */}
        {!loading && !error && (
          <Reveal>
            <div className="group relative mt-10">
              <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-width:none  [-ms-overflow-style:none]">
                {reviews.map((review) => (
                  <article
                    key={review._id}
                    className="flex flex-col justify-between w-[85%] sm:w-[45%] lg:w-[31%] shrink-0 snap-start rounded-2xl sm:rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg"
                  >
                    <div>
                      {/* Rating Stars */}
                      {renderStars(review.rating || 5)}

                      {/* Review Text */}
                      <p className="mt-4 text-xs leading-relaxed text-stone-600 sm:text-sm sm:leading-6 italic">
                        "{review.review}"
                      </p>
                    </div>

                    {/* Customer Info */}
                    <div className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-900">
                        {review.name ? review.name.charAt(0).toUpperCase() : "C"}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-stone-900 sm:text-sm">
                          {review.name}
                        </p>
                        {review.business && (
                          <p className="text-[11px] font-medium text-stone-500">
                            {review.business}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Mobile Scroll Indicator */}
              <div className="mt-2 flex items-center justify-center gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-emerald-700" />
                <span className="h-1.5 w-1.5 rounded-full bg-stone-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-stone-300" />
              </div>
            </div>
          </Reveal>
        )}

      </div>
    </section>
  );
};

export default Reviews;