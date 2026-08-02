import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="relative min-h-[75vh] flex items-center overflow-hidden bg-[#0a0a0a]">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-28 h-28 mx-auto mb-8 rounded-full border-2 border-dashed border-orange-500/40 flex items-center justify-center relative">
          <div className="w-16 h-16 rounded-full border-2 border-orange-500 flex items-center justify-center">
            <i className="fa-solid fa-camera text-orange-500 text-2xl" />
          </div>
        </div>
        <p className="section-label inline-flex mb-6">الصفحة غير موجودة</p>
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">
          <span className="gradient-text">404</span>
        </h1>
        <p className="text-xl text-neutral-400 mb-10 max-w-md mx-auto leading-relaxed">
          يبدو إن العدسة ما لقتش الصفحة اللي بتدور عليها. ممكن تكون اتنقلت أو مش
          موجودة أصلاً.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/"
            className="btn-primary inline-flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-house" />
            <span>العودة للرئيسية</span>
          </Link>
          <Link
            to="/blog"
            className="btn-secondary inline-flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-newspaper" />
            <span>تصفح المقالات</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
