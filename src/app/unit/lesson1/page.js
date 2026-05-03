import Link from 'next/link';

export default function Lesson1() {
  return (
    <div className="max-w-5xl mx-auto">
      {/* بطاقة المحتوى */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-r-8 border-blue-500">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">الدرس الأول: ما هو DaVinci Resolve</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-6">
          <div className="space-y-4">
            <section>
              <h3 className="font-bold text-xl text-blue-600">الهدف العام:</h3>
              <p>تعريف المتدرب بالبرنامج وأهميته في عالم صناعة الأفلام.</p>
            </section>
            <div className="bg-blue-50 p-4 rounded-lg text-sm">
              <p><strong>الأهداف المعرفية:</strong> أن يعدد المستخدم مميزات البرنامج.</p>
              <p><strong>الأهداف السلوكية:</strong> أن يقدر أهمية تصحيح الألوان.</p>
              <p><strong>الأهداف الإجرائية:</strong> أن يقوم المستخدم بتثبيت البرنامج.</p>
            </div>
            <p className="leading-relaxed">
              برنامج دافينشي ريزولف هو الحل الوحيد في العالم الذي يجمع بين التحرير، وتصحيح الألوان، والمؤثرات البصرية، والرسومات المتحركة.
            </p>
            <p className="leading-relaxed">
             برنامج احترافي للمونتاج + تصحيح الألوان + المؤثرات + الصوت
              (يعني كل حاجة في برنامج واحد)

              💡 بيستخدمه صناع أفلام حقيقيين في هوليوود

              ✨ أقسام البرنامج الرئيسية:
              Media (استيراد الملفات)
              Cut / Edit (المونتاج)
              Fusion (المؤثرات)
              Color (تصحيح الألوان)
              Fairlight (الصوت)
              Deliver (التصدير)
            </p>
            <div className="bg-yellow-50 p-4 border-r-4 border-yellow-400">
              <h4 className="font-bold">نشاط عملي:</h4>
              <p>قم بفتح البرنامج وتدوين رقم الإصدار المثبت على جهازك.</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <img src="/images/3b8c48d398e20b65524fab41cae5693c.jpg" alt="DaVinci" className="rounded-xl shadow-md w-full h-48 object-cover" />
            <iframe
              className="w-full h-64 rounded-xl shadow-inner"
              src="https://www.youtube.com/embed/8iGvUZKeLeU"
              title="YouTube video" allowFullScreen>
            </iframe>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center">
        <Link href="/unit/quizze1" className="bg-blue-600 text-white px-10 py-3 rounded-full hover:bg-blue-700 transition font-bold shadow-lg">
          انتقل لاختبار الدرس الأول
        </Link>
      </div>
    </div>
  );
}