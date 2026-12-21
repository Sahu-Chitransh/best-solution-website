import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { LANDING_PAGE_MAP } from '../data/landingPages';
import EnquiryForm from '../components/EnquiryForm';
import contactData from '../content/contact.json';
import NotFound from './NotFound';

export default function ProgramLanding({ slug }) {
  const data = LANDING_PAGE_MAP[slug];
  if (!data) return <NotFound />;

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A0A0A] via-[#171717] to-[#0A0A0A] text-white py-16 sm:py-24">
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: data.accentColor }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/courses" className="hover:text-white transition-colors">Courses</Link>
            <span>/</span>
            <span className="text-slate-200">{data.navLabel}</span>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FFC107]">
              <Sparkles size={13} />
              {data.badge}
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
              {data.h1}
              <span className="block text-[#EF5350] mt-1">{data.accentText}</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {data.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 rounded-full bg-[#D32F2F] hover:bg-[#B71C1C] text-white px-7 py-3.5 text-sm font-bold transition-colors shadow-lg"
              >
                Book Free Demo Class <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+919425959956"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:bg-white hover:text-[#0A0A0A] text-white px-7 py-3.5 text-sm font-bold transition-colors"
              >
                <Phone size={15} /> Call 94259 59956
              </a>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
            {data.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-white/8 border border-white/12 p-4 sm:p-5 backdrop-blur-sm"
              >
                <div className="text-2xl sm:text-3xl font-black text-white">{s.value}</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-3xl mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#D32F2F] bg-[#FFEBEE] px-3 py-1 rounded-full">
            Classroom Programs
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight text-[#0A0A0A]">
            Structured Batches Designed for Consistent Ranks
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {data.programs.map((prog) => (
            <article
              key={prog.title}
              className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm hover:border-[#D32F2F]/50 transition-colors"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#D32F2F] bg-[#FFEBEE] px-3 py-1 rounded-full">
                {prog.audience}
              </span>
              <h3 className="mt-4 text-2xl font-black text-[#0A0A0A]">{prog.title}</h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                {prog.summary}
              </p>
              <ul className="mt-6 space-y-3">
                {prog.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 size={18} className="text-[#D32F2F] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Why Best Solution */}
      <section className="bg-[#FAFAFA] border-y border-black/5 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0A0A0A] mb-10">
            Why Indore Parents Trust Best Solution
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data.whyChoose.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white border border-slate-200/80 p-6">
                <h3 className="text-lg font-bold text-[#0A0A0A]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Local Vijay Nagar Coverage */}
          <div className="mt-12 rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D32F2F]">
                <MapPin size={15} /> Vijay Nagar Campus · Indore
              </div>
              <p className="mt-2 text-sm sm:text-base font-semibold text-[#0A0A0A]">
                {contactData.address}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Easily accessible for students from {data.areasServed.join(', ')}.
              </p>
            </div>
            <a
              href={contactData.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D32F2F] text-[#D32F2F] hover:bg-[#D32F2F] hover:text-white px-6 py-2.5 text-sm font-bold transition-colors shrink-0"
            >
              Get Directions <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D32F2F]">
          <HelpCircle size={15} /> Frequently Asked Questions
        </div>
        <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-[#0A0A0A]">
          Common Questions About {data.navLabel}
        </h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {data.faqs.map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-[#0A0A0A]">{faq.q}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        {/* Related internal links */}
        <div className="mt-10 flex flex-wrap gap-3">
          {data.relatedLinks.map((rl) => (
            <Link
              key={rl.href}
              to={rl.href}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-[#FFEBEE] hover:text-[#D32F2F] text-slate-800 px-4 py-2 text-xs sm:text-sm font-semibold transition-colors"
            >
              {rl.label} <ArrowRight size={14} />
            </Link>
          ))}
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="bg-[#FAFAFA] border-t border-black/5 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#D32F2F] bg-[#FFEBEE] px-3 py-1 rounded-full">
              Admissions Open · 2026-27
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-[#0A0A0A]">
              Book a Free Demo Class in{' '}
              <span className="text-[#D32F2F]">Vijay Nagar, Indore.</span>
            </h2>
            <p className="mt-4 text-slate-600 max-w-md leading-relaxed">
              Experience a live classroom session, meet our senior faculty, and get a clear roadmap for your target exam — completely free.
            </p>
          </div>
          <EnquiryForm
            title={`Enquire for ${data.navLabel}`}
            subtitle="Our academic counsellor will call you shortly."
          />
        </div>
      </section>
    </div>
  );
}
