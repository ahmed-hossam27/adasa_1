import { siteInfo } from "../lib/data";

const About = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="section-label mb-6 inline-flex">من نحن</span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          نحكي قصة <span className="gradient-text">الضوء</span> بعدسة
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed">
          {siteInfo.description}
        </p>
        <p className="text-neutral-500 mt-6 leading-relaxed">
          فريقنا مجموعة من المصورين والكتّاب المهتمين بمشاركة خبراتهم مع كل من
          يحب التصوير، من الخطوات الأولى مع الهاتف المحمول وحتى احتراف الاستوديو
          والمعدات المتقدمة.
        </p>
        <p className="text-neutral-500 mt-4">
          للتواصل:{" "}
          <a
            href={`mailto:${siteInfo.email}`}
            className="text-orange-500 hover:text-orange-400 transition-colors"
          >
            {siteInfo.email}
          </a>
        </p>
      </div>
    </section>
  );
};

export default About;
