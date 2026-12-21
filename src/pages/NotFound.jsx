import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-xl text-center">
        <span className="inline-block rounded-full bg-[#FFEBEE] text-[#D32F2F] text-xs font-bold uppercase tracking-widest px-4 py-1.5">
          Error 404
        </span>
        <h1 className="mt-6 text-4xl sm:text-5xl font-black tracking-tight text-[#0A0A0A]">
          Page Not Found
        </h1>
        <p className="mt-4 text-slate-600 leading-relaxed">
          The page you are looking for may have moved or been updated. Explore our coaching programs
          in Vijay Nagar, Indore below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#D32F2F] hover:bg-[#B71C1C] text-white px-6 py-3 text-sm font-bold transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 hover:border-[#D32F2F] hover:text-[#D32F2F] text-slate-800 px-6 py-3 text-sm font-bold transition-colors"
          >
            View Courses <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-600">
          <Link to="/iit-jee-coaching-indore" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#FFEBEE] hover:text-[#D32F2F]">
            IIT-JEE Coaching
          </Link>
          <Link to="/neet-coaching-indore" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#FFEBEE] hover:text-[#D32F2F]">
            NEET Coaching
          </Link>
          <Link to="/foundation-coaching-indore" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#FFEBEE] hover:text-[#D32F2F]">
            Foundation (6–10)
          </Link>
          <Link to="/results" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#FFEBEE] hover:text-[#D32F2F]">
            Results
          </Link>
          <Link to="/contact" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#FFEBEE] hover:text-[#D32F2F]">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
