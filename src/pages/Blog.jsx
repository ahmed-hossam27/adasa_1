import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import Pagination from "../components/Pagination";
import { categories, posts } from "../lib/data";

const POSTS_PER_PAGE = 6;

const Blog = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get("search") ?? "";
  const initialCategory = searchParams.get("category") ?? "الكل";
  const initialPage = Number(searchParams.get("page") ?? "1");

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(
    Number.isNaN(initialPage) ? 1 : initialPage,
  );

  // Keep local state in sync if the URL changes externally (e.g. footer/category links)
  useEffect(() => {
    setSearchTerm(searchParams.get("search") ?? "");
    setSelectedCategory(searchParams.get("category") ?? "الكل");
    const page = Number(searchParams.get("page") ?? "1");
    setCurrentPage(Number.isNaN(page) ? 1 : page);
  }, [searchParams]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);

    if (updates.search !== undefined) {
      if (updates.search) next.set("search", updates.search);
      else next.delete("search");
    }
    if (updates.category !== undefined) {
      if (updates.category && updates.category !== "الكل")
        next.set("category", updates.category);
      else next.delete("category");
    }
    if (updates.page !== undefined) {
      if (updates.page > 1) next.set("page", String(updates.page));
      else next.delete("page");
    }

    setSearchParams(next);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    updateParams({ search: value, page: 1 });
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    updateParams({ category: value, page: 1 });
  };

  const handlePageChange = (page) => {
    updateParams({ page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "الكل" || post.category === selectedCategory;
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        query === "" ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE,
  );

  return (
    <section className="py-16 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-label mb-4 inline-flex">
            <i className="fa-solid fa-newspaper text-orange-500 ml-2 text-xs" />
            المدونة
          </span>
          <h1 className="section-title text-white">كل المقالات</h1>
          <p className="section-subtitle max-w-lg mx-auto">
            {filteredPosts.length} مقالة تنتظر أن تكتشفها
          </p>
        </div>

        {/* Filters bar */}
        <div className="bg-[#161616] border border-[#262626] rounded-2xl p-4 md:p-5 mb-10 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="ابحث عن مقالة، وسم، أو موضوع..."
              className="w-full px-5 py-3 pr-11 rounded-xl bg-[#0a0a0a] border border-[#262626] focus:outline-none focus:border-orange-500/50 text-white placeholder-neutral-500 text-sm transition-colors"
            />
            <i className="fa-solid fa-magnifying-glass absolute top-1/2 -translate-y-1/2 right-4 text-neutral-500 text-sm" />
          </div>

          {/* Category dropdown (not tabs/nav, per assignment requirement) */}
          <div className="relative lg:w-56">
            <select
              value={selectedCategory}
              onChange={(event) => handleCategoryChange(event.target.value)}
              className="w-full appearance-none px-5 py-3 pr-11 rounded-xl bg-[#0a0a0a] border border-[#262626] focus:outline-none focus:border-orange-500/50 text-white text-sm transition-colors cursor-pointer"
            >
              <option value="الكل">كل التصنيفات</option>
              {categories.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            <i className="fa-solid fa-chevron-down absolute top-1/2 -translate-y-1/2 right-4 text-neutral-500 text-xs pointer-events-none" />
          </div>

          {/* View toggle */}
          <div className="flex items-center bg-[#0a0a0a] border border-[#262626] rounded-xl p-1.5 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="عرض شبكي"
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 ${
                viewMode === "grid"
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                  : "text-neutral-500 hover:text-white"
              }`}
            >
              <i className="fa-solid fa-grip" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="عرض قائمة"
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 ${
                viewMode === "list"
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                  : "text-neutral-500 hover:text-white"
              }`}
            >
              <i className="fa-solid fa-list" />
            </button>
          </div>
        </div>

        {/* Results */}
        {paginatedPosts.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#161616] border border-[#262626] flex items-center justify-center">
              <i className="fa-solid fa-magnifying-glass text-2xl text-neutral-600" />
            </div>
            <p className="text-xl font-semibold text-white mb-2">
              مفيش نتائج مطابقة
            </p>
            <p className="text-neutral-500">
              جرّب كلمة بحث مختلفة أو غيّر التصنيف
            </p>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                : "flex flex-col gap-6"
            }
          >
            {paginatedPosts.map((post) => (
              <PostCard key={post.id} post={post} view={viewMode} />
            ))}
          </div>
        )}

        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </section>
  );
};

export default Blog;
