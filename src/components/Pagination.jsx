const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const buildPages = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  const pages = buildPages();

  const base =
    "min-w-[42px] h-11 flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-200";
  const def =
    "border border-orange-900/40 bg-[#1c1207] text-orange-200/40 hover:border-orange-500/50 hover:text-orange-400 hover:bg-orange-500/10 hover:-translate-y-0.5 cursor-pointer";
  const active =
    "bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-[0_4px_18px_rgba(249,115,22,0.45)]";
  const dis =
    "border border-orange-950/30 bg-[#1c1207] text-orange-200/15 cursor-not-allowed";

  return (
    <div className="mt-14 flex flex-col items-center gap-5">
      {/* Progress bar style indicator */}
      <div className="w-full max-w-xs bg-orange-950/50 rounded-full h-1.5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-500"
          style={{ width: `${(currentPage / totalPages) * 100}%` }}
        />
      </div>

      <p className="text-xs text-orange-200/25 font-medium">
        Page <span className="text-orange-400 font-bold">{currentPage}</span>{" "}
        of <span className="text-orange-400 font-bold">{totalPages}</span>
      </p>

      <div className="flex items-center gap-2 flex-wrap justify-center">
        {/* Prev */}
        <button
          id="pagination-prev"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`${base} px-4 gap-1 ${currentPage === 1 ? dis : def}`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
          Prev
        </button>

        {pages.map((page, i) =>
          page === "..." ? (
            <span key={`e-${i}`} className="text-orange-200/25 text-sm px-1">
              …
            </span>
          ) : (
            <button
              key={page}
              id={`pagination-page-${page}`}
              onClick={() => onPageChange(page)}
              className={`${base} px-0 ${page === currentPage ? active : def}`}
            >
              {page}
            </button>
          ),
        )}

        {/* Next */}
        <button
          id="pagination-next"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`${base} px-4 gap-1 ${currentPage === totalPages ? dis : def}`}
        >
          Next
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Pagination;
