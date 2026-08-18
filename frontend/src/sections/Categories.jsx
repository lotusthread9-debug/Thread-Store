import { useEffect, useState } from "react";
import { getCategories } from "../api/api";
import Reveal from "../components/Reveal";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        setError("Unable to load categories.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section id="categories" className="bg-stone-50/50 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <Reveal>
          <div className="mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-800">
              Explore
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Our Categories
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
              Explore our range of threads manufactured and supplied for
              different applications.
            </p>
          </div>
        </Reveal>

        {/* Loading State Skeleton */}
        {loading && (
          <div className="flex gap-4 overflow-x-hidden py-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="min-w-[80%] shrink-0 rounded-2xl bg-stone-200/80 aspect-4/5 animate-pulse sm:min-w-[45%] lg:min-w-[31%]"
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

        {/* Category Carousel Container */}
        {!loading && !error && (
          <Reveal>
            <div className="group relative">
              <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-width:none [-ms-overflow-style:none]">
                {categories.map((category) => (
                  <div
                    key={category._id}
                    className="group/card relative flex-none w-[82%] snap-start overflow-hidden rounded-2xl sm:rounded-3xl bg-stone-900 shadow-md transition-all duration-300 hover:shadow-xl sm:w-[45%] lg:w-[31%]"
                  >
                    {/* Card Image */}
                    <div className="relative aspect-4/5 w-full overflow-hidden">
                      <img
                        src={
                          category.image?.url ||
                          "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?auto=format&fit=crop&w=900&q=80"
                        }
                        alt={category.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-linear-to-t from-stone-950 via-stone-950/40 to-transparent opacity-85 transition-opacity duration-300 group-hover/card:opacity-90" />

                      {/* Card Content */}
                      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 sm:p-6 text-white">
                        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                          {category.name}
                        </h3>

                        {category.description && (
                          <p className="mt-2 text-xs sm:text-sm text-stone-300 line-clamp-2 leading-relaxed">
                            {category.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Scroll Indicator */}
              {/* <div className="mt-2 flex items-center justify-center gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-emerald-700" />
                <span className="h-1.5 w-1.5 rounded-full bg-stone-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-stone-300" />
              </div> */}
            </div>
          </Reveal>
        )}

      </div>
    </section>
  );
};

export default Categories;