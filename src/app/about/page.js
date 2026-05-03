export default function About() {
  return (
    <div className="max-w-4xl mx-auto text-center py-10">
      <div className="bg-white p-10 rounded-2xl shadow-xl border-b-8 border-blue-600">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">حول المنصة التعليمية (الطالب/يوسف ياسر - معلم حاسب ألي)</h1>
        <p className="text-xl leading-relaxed text-slate-700 mb-6">
          هذه المنصة تهدف إلى تبسيط مهارات المونتاج وتصحيح الألوان باستخدام DaVinci Resolve للمبتدئين في الوطن العربي. 
          نعتمد في منهجيتنا على التعلم التفاعلي من خلال شرح مبسط، أنشطة عملية، واختبارات قياس مستوى.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-right">
          <div className="p-4 bg-slate-50 rounded-lg">
            <h3 className="font-bold text-blue-600 mb-2">رؤيتنا:</h3>
            <p>تخريج جيل مبدع يتقن أدوات صناعة المحتوى بأعلى جودة ممكنة.</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <h3 className="font-bold text-blue-600 mb-2">أهدافنا:</h3>
            <p>توفير محتوى تعليمي مجاني ومنظم يغني المتعلم عن البحث العشوائي.</p>
          </div>
        </div>
      </div>
    </div>
  );
}