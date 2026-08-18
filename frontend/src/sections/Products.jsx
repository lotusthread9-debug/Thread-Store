import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import { getProducts } from "../api/api";
import Reveal from "../components/Reveal";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <section
        id="products"
        className="bg-stone-100/60 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <Reveal>
            <div className="mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-800">
                Our Range
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
                Featured Products
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                Explore some of our thread products and contact us directly
                for more information.
              </p>
            </div>
          </Reveal>

          {/* Skeleton Loader State */}
          {loading && (
            <div className="flex gap-4 sm:gap-6 overflow-x-hidden py-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="w-[78%] sm:w-[45%] md:w-[31%] lg:w-[23%] shrink-0 rounded-2xl bg-stone-200/80 h-80 animate-pulse"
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

          {/* Product Cards Slider */}
          {!loading && !error && (
            <Reveal>
              <div className="group relative">
                <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-width:none [-ms-overflow-style:none]">
                  {products.map((product) => (
                    <div
                      key={product._id}
                      className="w-[78%] sm:w-[45%] md:w-[31%] lg:w-[23%] shrink-0 snap-start"
                    >
                      <ProductCard
                        product={product}
                        onViewDetails={setSelectedProduct}
                      />
                    </div>
                  ))}
                </div>

                {/* Mobile Slider Indicator */}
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

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
};

export default Products;