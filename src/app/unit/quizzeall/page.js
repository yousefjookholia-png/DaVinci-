"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function QuizAll() {
  const [score, setScore] = useState(null);
  const [answers, setAnswers] = useState({});

  const allQuestions = [
    { id: 1, q: "الشركة المطورة هي؟", options: ["Sony", "Blackmagic", "Adobe"], correct: "Blackmagic" },
    { id: 2, q: "صفحة تصدير الفيديو؟", options: ["Deliver", "Edit", "Cut"], correct: "Deliver" },
    { id: 3, q: "اختصار أداة القص؟", options: ["B", "C", "A"], correct: "B" },
    { id: 4, q: "صفحة معالجة الصوت هي؟", options: ["Fairlight", "Fusion", "Color"], correct: "Fairlight" },
    { id: 5, q: "دافينشي يجمع بين التلوين والمونتاج؟", options: ["صح", "خطأ"], correct: "صح" },
  ];

  const handleSelect = (id, opt) => setAnswers({...answers, [id]: opt});

  return (
    <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-2xl border-2 border-blue-50">
      <h1 className="text-3xl font-bold text-center text-blue-800 mb-8">🏆 الاختبار النهائي</h1>
      {allQuestions.map((q, i) => (
        <div key={q.id} className="mb-8 bg-slate-50 p-6 rounded-2xl">
          <p className="text-lg font-bold mb-4">{i+1}. {q.q}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {q.options.map(o => (
              <button key={o} onClick={() => handleSelect(q.id, o)} 
              className={`p-3 text-right rounded-xl border-2 transition ${answers[q.id] === o ? 'border-blue-600 bg-blue-600 text-white' : 'bg-white border-slate-200'}`}>
                {o}
              </button>
            ))}
          </div>
        </div>
      ))}
      <button onClick={() => {
        let s = 0;
        allQuestions.forEach(q => { if(answers[q.id] === q.correct) s++; });
        setScore(s);
      }} className="w-full bg-blue-700 text-white py-4 rounded-2xl text-xl font-bold">تأكيد الإجابات</button>
      {score !== null && (
        <div className="mt-8 p-6 bg-green-100 rounded-2xl text-center border-2 border-green-300">
          <h2 className="text-2xl font-bold text-green-800">أحسنت! النتيجة: {score} / 5</h2>
          <Link href="/" className="inline-block mt-4 text-blue-700 font-bold">رجوع للرئيسية</Link>
        </div>
      )}
    </div>
  );
}