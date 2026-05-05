import { useState } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import SkeletonCard from "./components/SkeletonCard";
import Pagination from "./components/Pagination";
import useProducts from "./hooks/useProducts";

const LIMIT = 10;

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const { products, loading, error, totalPages, totalItems } = useProducts(
    currentPage,
    LIMIT,
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-[#0c0804] text-orange-50">
      <Header totalItems={totalItems} loading={loading} />

      {/* ── Hero Banner ── */}
      <div className="relative border-b border-orange-950/50 overflow-hidden">
        {/* Background glow blobs */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-56 h-56 bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500/70 mb-3">
            ✦ New arrivals every day
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-3 leading-tight">
            Shop what&apos;s{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              trending
            </span>
          </h1>
          <p className="text-orange-200/35 text-base max-w-md leading-relaxed">
            Handpicked products from top brands with unbeatable deals and fast delivery.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        {/* ── Loading ── */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: LIMIT }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* ── Error ── */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-3xl">
              ⚠️
            </div>
            <h3 className="text-red-400 text-lg font-bold">Failed to load products</h3>
            <p className="text-orange-200/30 text-sm max-w-sm">{error}</p>
            <button
              onClick={() => setCurrentPage((p) => p)}
              className="mt-1 px-6 py-2.5 rounded-xl text-sm font-bold text-[#0c0804]
                         bg-gradient-to-r from-orange-400 to-amber-400
                         hover:shadow-[0_4px_20px_rgba(249,115,22,0.4)]
                         hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {/* ── Product Grid ── */}
        {!loading && !error && products.length > 0 && (
          <>
            {/* Results info */}
            <p className="text-xs text-orange-200/25 font-medium mb-6">
              Showing{" "}
              <span className="text-orange-400 font-bold">{products.length}</span>{" "}
              of{" "}
              <span className="text-orange-400 font-bold">{totalItems}</span>{" "}
              products
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}

        {/* ── Empty ── */}
        {!loading && !error && products.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
            <span className="text-5xl">📦</span>
            <p className="text-orange-200/35 font-semibold">No products found</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
