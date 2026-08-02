import { Link } from "react-router-dom";
import { categories, siteInfo } from "../lib/data";

const socialIcons = [
  { key: "twitter", icon: "fa-brands fa-x-twitter", label: "تويتر" },
  { key: "github", icon: "fa-brands fa-github", label: "جيثب" },
  { key: "linkedin", icon: "fa-brands fa-linkedin-in", label: "لينكدإن" },
  { key: "youtube", icon: "fa-brands fa-youtube", label: "يوتيوب" },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#0a0a0a] text-neutral-300 border-t border-[#262626]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-all duration-300 shadow-[0_4px_20px_rgba(249,115,22,0.3)]">
                <span className="text-white font-bold text-xl">ع</span>
              </div>
              <span className="text-xl font-bold text-white">
                {siteInfo.name}
              </span>
            </Link>
            <p className="text-sm text-neutral-500 mb-6 leading-relaxed">
              {siteInfo.description}
            </p>
            <div className="flex gap-2">
              {socialIcons.map((social) => (
                <a
                  key={social.key}
                  href={siteInfo.social[social.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-[#161616] border border-[#262626] hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <i className={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full" />
              استكشف
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300"
                >
                  المدونة
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300"
                >
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full" />
              التصنيفات
            </h3>
            <ul className="space-y-4">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    to={`/blog?category=${encodeURIComponent(category.name)}`}
                    className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full" />
              ابقى على اطلاع
            </h3>
            <p className="text-sm text-neutral-500 mb-4">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>
            <form
              className="space-y-3"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                placeholder="أدخل بريدك الإلكتروني"
                type="email"
                className="w-full px-4 py-3 bg-[#161616] border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300 placeholder-neutral-600"
              />
              <button type="submit" className="w-full btn-primary text-sm">
                اشترك
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-600">
              © 2026 {siteInfo.name}. صنع بكل{" "}
              <i className="fa-solid fa-heart text-orange-500" /> جميع الحقوق
              محفوظة.
            </p>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-sm text-neutral-600 hover:text-orange-500 transition-colors duration-300"
              >
                سياسة الخصوصية
              </Link>
              <Link
                to="/terms"
                className="text-sm text-neutral-600 hover:text-orange-500 transition-colors duration-300"
              >
                شروط الخدمة
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
