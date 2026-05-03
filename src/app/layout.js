import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'دورة DaVinci Resolve للمبتدئين',
  description: 'تعلم المونتاج باحترافية',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">تعلم دافينشي</Link>
            <div className="space-x-4 space-x-reverse">
              <Link href="/" className="hover:text-blue-500 m-5">الرئيسية</Link>
              <Link href="/about" className="hover:text-blue-500 m-5">عن الدورة</Link>
            </div>
          </div>
        </nav>
        <main className="min-h-screen container mx-auto p-6">
          {children}
        </main>
        <footer className="bg-blue-600 text-white p-6 text-center mt-10">
          <p>جميع الحقوق محفوظة &copy; 2026</p>
        </footer>
      </body>
    </html>
  );
}