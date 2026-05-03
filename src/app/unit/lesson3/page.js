import Link from 'next/link';

export default function Lesson3() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-r-8 border-blue-500">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">الدرس الثالث: المونتاج الأساسي</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-6">
          <div className="space-y-4">
            <section>
              <h3 className="font-bold text-xl text-blue-600">الهدف العام:</h3>
              <p>إتقان مهارات القص والترتيب وإضافة الانتقالات الأساسية.</p>
            </section>
            <div className="bg-blue-50 p-4 rounded-lg text-sm">
              <p><strong>الأهداف المعرفية:</strong> فهم مفهوم الـ Timeline.</p>
              <p><strong>الأهداف السلوكية:</strong> الدقة في اختيار نقاط البداية والنهاية.</p>
              <p><strong>الأهداف الإجرائية:</strong> استخدام أداة Blade لقص الفيديو.</p>
            </div>
            <p>سوف نتعلم كيفية وضع المقاطع بجانب بعضها البعض وكيفية إزالة الأجزاء غير المرغوب بها.</p>
            <p>
              Blade Tool 🔪 → قص الفيديو
              Selection Tool 🖱️ → تحريك المقاطع
              Zoom → تكبير التايم لاين
              🎯 تجربة:
              حط فيديو
              قصه في نصه
              احذف جزء
              حرك الباقي
            </p>
            <div className="bg-yellow-50 p-4 border-r-4 border-yellow-400">
              <h4 className="font-bold">نشاط عملي:</h4>
              <p>أضف مقطعين إلى التايملاين وقم بقص جزء من المنتصف.</p>
              <p>Blade Tool 🔪 → قص الفيديو
                Selection Tool 🖱️ → تحريك المقاطع
                Zoom → تكبير التايم لاين

                🎯 تجربة:

                حط فيديو
                قصه في نصه
                احذف جزء
                حرك الباقي</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <img src="/images/24aa00556dcb6d007f180618f435ca00.jpg" alt="Editing" className="rounded-xl shadow-md object-cover" />
            <iframe className="w-full h-64 rounded-xl shadow-inner" src="https://www.youtube.com/embed/0qNyzv0pyxE" title="YouTube video" allowFullScreen></iframe>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <Link href="/unit/lesson2" className="text-blue-600 font-bold">← الدرس السابق</Link>
        <Link href="/unit/quizze3" className="bg-blue-600 text-white px-10 py-3 rounded-full font-bold shadow-lg">
          اختبار الدرس الثالث
        </Link>
      </div>
    </div>
  );
}