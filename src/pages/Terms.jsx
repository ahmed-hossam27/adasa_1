const Terms = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="section-label mb-6 inline-flex">قانوني</span>
        <h1 className="text-4xl font-bold text-white mb-6">شروط الخدمة</h1>
        <div className="space-y-4 text-neutral-400 leading-relaxed">
          <p>
            باستخدامك لموقع عدسة، فإنك توافق على استخدام المحتوى لأغراض شخصية
            وتعليمية فقط.
          </p>
          <p>جميع المقالات والصور محمية بحقوق الملكية الفكرية لأصحابها.</p>
          <p>نحتفظ بالحق في تحديث هذه الشروط في أي وقت دون إشعار مسبق.</p>
        </div>
      </div>
    </section>
  );
};

export default Terms;
