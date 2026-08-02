const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#161616] border border-[#262626] text-neutral-400 hover:text-white hover:border-orange-500/30 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-neutral-400 disabled:hover:border-[#262626]"
        aria-label="الصفحة السابقة"
      >
        <i className="fa-solid fa-chevron-right" />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={`w-11 h-11 flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300 ${
            page === currentPage
              ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
              : "bg-[#161616] border border-[#262626] text-neutral-400 hover:text-white hover:border-orange-500/30"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#161616] border border-[#262626] text-neutral-400 hover:text-white hover:border-orange-500/30 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-neutral-400 disabled:hover:border-[#262626]"
        aria-label="الصفحة التالية"
      >
        <i className="fa-solid fa-chevron-left" />
      </button>
    </div>
  );
};

export default Pagination;
