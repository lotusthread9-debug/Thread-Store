import { useEffect } from "react";
import { getWhatsAppUrl } from "../utils/whatsapp";

const ProductModal = ({ product, onClose }) => {
  // Prevent background scrolling when modal is open on mobile/desktop
  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [product]);

  if (!product) return null;

  const categoryName =
    typeof product.category === "object"
      ? product.category?.name
      : product.category;

  const whatsappUrl = getWhatsAppUrl(
    `Hi, I'm interested in ${product.name}. Please share the price and details.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/60 p-0 sm:p-4 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[85vh] sm:max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Scrollable Container */}
        <div className="overflow-y-auto">
          
          {/* Product Image Container */}
          <div className="relative aspect-4/3 w-full overflow-hidden bg-stone-100">
            <img
              src={
                product.image?.url ||
                "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80"
              }
              alt={product.name}
              className="h-full w-full object-cover"
            />

            {/* Gradient shadow overlay for top close button visibility */}
            <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-stone-900/40 to-transparent" />

            {/* Glassmorphic SVG Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-stone-700 backdrop-blur-md shadow-md transition-all hover:bg-white hover:scale-105 active:scale-95"
              aria-label="Close modal"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Details Content Area */}
          <div className="p-5 sm:p-6">
            
            {/* Category Pill Tag */}
            {categoryName && (
              <span className="inline-block rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                {categoryName}
              </span>
            )}

            {/* Title */}
            <h2 className="mt-2 text-xl font-extrabold text-stone-900 sm:text-2xl">
              {product.name}
            </h2>

            {/* Full Description */}
            <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm sm:leading-6 whitespace-pre-line">
              {product.description}
            </p>

            {/* WhatsApp CTA */}
            <div className="mt-6 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 py-3.5 px-6 text-sm font-bold text-white shadow-md transition-all hover:bg-emerald-700 active:scale-[0.98]"
              >
                {/* SVG WhatsApp Icon */}
                <svg
                  className="h-5 w-5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>Enquire on WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;