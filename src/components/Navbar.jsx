import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { siteInfo } from "../lib/data";

const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchValue.trim();
    navigate(trimmed ? `/blog?search=${encodeURIComponent(trimmed)}` : "/blog");
    setSearchOpen(false);
    setSearchValue("");
  };

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center group-hover:scale-105 transition-all duration-300">
              <span className="text-white font-bold text-xl">ع</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent">
                {siteInfo.name}
              </span>
              <span className="text-xs text-orange-400/80 hidden sm:block tracking-wide">
                {siteInfo.tagline}
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center">
            <div className="flex items-center bg-[#161616] rounded-full p-1.5 border border-[#262626]">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive(link.to)
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              aria-label="بحث"
              className="p-3 text-neutral-500 hover:text-orange-500 hover:bg-[#161616] rounded-xl transition-all duration-300 border border-transparent hover:border-[#262626]"
            >
              <i className="fa-solid fa-magnifying-glass text-lg" />
            </button>
            <Link to="/blog" className="btn-primary text-sm">
              ابدأ القراءة
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="القائمة"
            className="md:hidden p-3 text-neutral-400 hover:text-white hover:bg-[#161616] rounded-xl transition-all duration-300 border border-transparent hover:border-[#262626]"
          >
            <i
              className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} text-xl`}
            />
          </button>
        </div>

        {searchOpen && (
          <div className="hidden md:block pb-4">
            <form
              onSubmit={handleSearchSubmit}
              className="relative max-w-md mr-auto"
            >
              <input
                type="text"
                autoFocus
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="ابحث عن مقالة..."
                className="w-full px-5 py-3 pr-11 rounded-xl bg-[#161616] border border-[#262626] focus:outline-none focus:border-orange-500/50 text-white placeholder-neutral-500 text-sm transition-colors"
              />
              <i className="fa-solid fa-magnifying-glass absolute top-1/2 -translate-y-1/2 right-4 text-neutral-500 text-sm" />
            </form>
          </div>
        )}

        {menuOpen && (
          <div className="md:hidden overflow-hidden pb-4">
            <div className="bg-[#161616] backdrop-blur-xl rounded-2xl p-4 border border-[#262626]">
              <form onSubmit={handleSearchSubmit} className="relative mb-3">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="ابحث عن مقالة..."
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-[#0a0a0a] border border-[#262626] focus:outline-none focus:border-orange-500/50 text-white placeholder-neutral-500 text-sm"
                />
                <i className="fa-solid fa-magnifying-glass absolute top-1/2 -translate-y-1/2 right-4 text-neutral-500 text-sm" />
              </form>
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive(link.to)
                        ? "bg-orange-500/10 text-orange-500 border border-orange-500/30"
                        : "text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/blog"
                  className="btn-primary text-sm text-center mt-2"
                >
                  ابدأ القراءة
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
