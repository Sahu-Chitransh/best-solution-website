import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-white px-6 py-24 text-center">
      <div className="max-w-lg">
        <span className="inline-block rounded-full bg-[#FFEBEE] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#D32F2F]">
          404 · Page Not Found
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl font-black tracking-tight text-[#0A0A0A]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          The link may be outdated or the address may have been typed incorrectly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#D32F2F] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#B71C1C] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link
            to="/courses"
            className="rounded-full border border-slate-200 px-7 py-3.5 text-sm font-bold text-[#0A0A0A] hover:border-[#D32F2F] hover:text-[#D32F2F] transition-colors"
          >
            Explore Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
