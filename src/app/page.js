import Link from 'next/link';

export default function Home() {
  const units = [
    { id: 1, title: 'ما هو DaVinci Resolve', path: 'lesson1' },
    { id: 2, title: 'واجهة البرنامج', path: 'lesson2' },
    { id: 3, title: 'المونتاج الأساسي', path: 'lesson3' },
  ];

  return (
    <div className="text-center py-12">
      <h1 className="text-5xl font-extrabold text-blue-700 mb-4">احترف المونتاج مع DaVinci Resolve</h1>
      <p className="text-xl text-slate-600 mb-10">منصة تفاعلية تعليمية مصممة خصيصاً للمبتدئين.</p>
      
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {units.map((unit) => (
          <div key={unit.id} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border-t-4 border-blue-500">
            <h3 className="text-xl font-bold mb-4">{unit.title}</h3>
            <Link 
              href={`/unit/${unit.path}`} 
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700"
            >
              ابدأ الدرس
            </Link>
          </div>
        ))}
      </div>
      
      <div className="mt-12">
        <Link href="/unit/quizzeall" className="bg-slate-800 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-slate-900 shadow-lg">
          الاختبار النهائي الشامل 🏆
        </Link>
      </div>
    </div>
  );
}