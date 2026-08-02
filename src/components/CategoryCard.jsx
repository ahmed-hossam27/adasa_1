import { Link } from "react-router-dom";
import { getCategoryIcon } from "../lib/data";

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/blog?category=${encodeURIComponent(category.name)}`}
      className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
          <i
            className={`${getCategoryIcon(category.name)} text-xl text-orange-500 group-hover:text-white transition-colors duration-300`}
          />
        </div>
        <h3 className="font-bold text-lg text-white mb-1">{category.name}</h3>
        <p className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
          {category.count} مقالة
        </p>
        <div className="absolute top-0 left-0 w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
          <i className="fa-solid fa-arrow-left text-white text-xs" />
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
