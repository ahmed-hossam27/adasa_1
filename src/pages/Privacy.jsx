const Privacy = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="section-label mb-6 inline-flex">قانوني</span>
        <h1 className="text-4xl font-bold text-white mb-6">سياسة الخصوصية</h1>
        <div className="space-y-4 text-neutral-400 leading-relaxed">
          <p>نحترم خصوصيتك ولا نشارك بياناتك مع أي جهة خارجية بدون إذنك.</p>
          <p>
            البيانات التي نجمعها (مثل بريدك الإلكتروني عند الاشتراك في النشرة)
            تُستخدم فقط لإرسال مقالات وتحديثات جديدة.
          </p>
          <p>
            يمكنك إلغاء الاشتراك في أي وقت من خلال الرابط الموجود في نهاية كل
            رسالة بريدية.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Privacy;
