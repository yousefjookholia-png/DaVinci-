"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Quiz1() {
  const [score, setScore] = useState(null);
  const [answers, setAnswers] = useState({});

const questions = [
  {
    id: 1,
    q: "ما اسم أداة القص في DaVinci Resolve؟",
    options: ["Blade Tool", "Move Tool", "Zoom Tool"],
    correct: "Blade Tool"
  },
  {
    id: 2,
    q: "ما وظيفة Selection Tool؟",
    options: [
      "قص الفيديو",
      "تحريك المقاطع",
      "تصدير الفيديو"
    ],
    correct: "تحريك المقاطع"
  },
  {
    id: 3,
    q: "وظيفة الـ Zoom في الـ Timeline هي:",
    options: [
      "تكبير وتصغير العرض",
      "حذف الفيديو",
      "إضافة مؤثرات"
    ],
    correct: "تكبير وتصغير العرض"
  },
  {
    id: 4,
    q: "ما أول خطوة في المونتاج؟",
    options: [
      "تصدير الفيديو",
      "استيراد الفيديو",
      "إضافة مؤثرات"
    ],
    correct: "استيراد الفيديو"
  }
];
  const handleSelect = (id, opt) => setAnswers({...answers, [id]: opt});
  const getScore = () => {
    let s = 0;
    questions.forEach(q => { if(answers[q.id] === q.correct) s++; });
    setScore(s);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold text-blue-700 text-center mb-8">اختبار الدرس الأول</h2>
      {questions.map((q) => (
        <div key={q.id} className="mb-6 border-b pb-4 last:border-0">
          <p className="font-bold mb-4">{q.id}- {q.q}</p>
          <div className="grid gap-2">
            {q.options.map(o => (
              <button key={o} onClick={() => handleSelect(q.id, o)} 
              className={`p-3 text-right rounded-lg border transition ${answers[q.id] === o ? 'bg-blue-600 text-white' : 'hover:bg-blue-50'}`}>
                {o}
              </button>
            ))}
          </div>
        </div>
      ))}
      <button onClick={getScore} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 shadow-lg">إظهار النتيجة</button>
      {score !== null && (
        <div className="mt-6 p-4 bg-blue-50 text-center rounded-xl animate-pulse">
          <p className="text-xl font-bold">نتيجتك: {score} من {questions.length}</p>
          <Link href="/unit/lesson2" className="text-blue-600 block mt-2 underline">الدرس التالي</Link>
        </div>
      )}
    </div>
  );
}