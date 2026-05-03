import Link from 'next/link';

export default function Lesson2() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-r-8 border-blue-500">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">الدرس الثاني: واجهة البرنامج</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-6">
          <div className="space-y-4">
            <section>
              <h3 className="font-bold text-xl text-blue-600">الهدف العام:</h3>
              <p>فهم تقسيمات واجهة دافينشي ريزولف وكيفية التنقل بين صفحات العمل.</p>
            </section>
            <div className="bg-blue-50 p-4 rounded-lg text-sm">
              <p><strong>الأهداف المعرفية:</strong> معرفة الفرق بين صفحة Cut وصفحة Edit.</p>
              <p><strong>الأهداف السلوكية:</strong> تنظيم مساحة العمل بما يتناسب مع راحة المستخدم.</p>
              <p><strong>الأهداف الإجرائية:</strong> استيراد وسائط داخل مجمع الوسائط.</p>
            </div>
            <p>تتكون الواجهة من 7 صفحات أساسية تظهر في الأسفل، كل صفحة مخصصة لمرحلة معينة من الإنتاج.</p>
            Media Pool → ملفاتك (فيديوهات / صور / صوت)
            <p>
              Viewer → شاشة العرض
            Timeline → مكان المونتاج

            🎯 تجربة:

            افتح البرنامج
            اسحب فيديو واحد
            ضيفه في الـ Timeline
            </p>
            <div className="bg-yellow-50 p-4 border-r-4 border-yellow-400">
              <h4 className="font-bold">نشاط عملي:</h4>
              <p>قم بالضغط على كل أيقونة في شريط الصفحات السفلي وتعرف على اسم كل صفحة.</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <img src="/images/f40ff3c5c9c368e18e38116527e11829.jpg" alt="Interface" className="rounded-xl shadow-md w-full h-48 object-cover" />
            <iframe className="w-full h-64 rounded-xl shadow-inner" src="https://www.youtube.com/embed/SrJOE2pEp7A" title="YouTube video" allowFullScreen></iframe>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <Link href="/unit/lesson1" className="text-blue-600 font-bold">← الدرس السابق</Link>
        <Link href="/unit/quizze2" className="bg-blue-600 text-white px-10 py-3 rounded-full font-bold shadow-lg">
          اختبار الدرس الثاني
        </Link>
      </div>
    </div>
  );
}