const ProductCard = ({ product, onViewDetails }) => {
  const categoryName =
    typeof product?.category === "object"
      ? product.category?.name
      : product?.category;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative aspect-4/5 w-full overflow-hidden bg-stone-100">
        <img
          src={
            product?.image?.url ||
            "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80"
          }
          alt={product?.name || "Product image"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-stone-900/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">

        {/* Category Badge */}
        {categoryName && (
          <div className="mb-2 self-start">
            <span className="inline-block rounded-md border border-amber-200/60 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
              {categoryName}
            </span>
          </div>
        )}

        {/* Product Name */}
        <h3 className="line-clamp-1 text-base font-bold text-stone-900 transition-colors group-hover:text-emerald-800 sm:text-lg">
          {product?.name}
        </h3>

        {/* Short Description */}
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-500 sm:text-sm">
          {product?.shortDescription}
        </p>

        {/* Action Button */}
        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-xs font-bold text-stone-800 transition-all hover:border-emerald-600 hover:bg-emerald-600 hover:text-white active:scale-[0.98]"
          >
            <span>View Details</span>
            <svg
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

      </div>
    </article>
  );
};

export default ProductCard;