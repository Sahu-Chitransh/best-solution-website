import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy, Sparkles, Medal,
  ArrowRight, ShieldCheck,
} from 'lucide-react';
import resultsData from '../content/results.json';

const formatPosterAlt = (src, prefix, idx) => {
  const file = (src || '').split('/').pop()?.replace(/\.[^.]+$/, '') || '';
  const cleaned = file.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return cleaned && !/^\d+$/.test(cleaned)
    ? `${prefix} result poster: ${cleaned}`
    : `${prefix} achiever poster ${idx + 1}`;
};

export default function Results() {
  const [filter, setFilter] = useState('all'); // 'all' | 'jee' | 'neet'

  const rawJee = (resultsData?.jee || []).map((img) =>
    typeof img === 'string' ? img : img?.image || Object.values(img || {})[0] || ''
  );
  const rawNeet = (resultsData?.neet || []).map((img) =>
    typeof img === 'string' ? img : img?.image || Object.values(img || {})[0] || ''
  );

  const jeeItems = rawJee.map((src, idx) => ({
    src,
    type: 'jee',
    label: formatPosterAlt(src, 'Best Solution IIT-JEE', idx),
    badge: 'IIT-JEE',
    badgeColor: '#D32F2F',
  }));

  const neetItems = rawNeet.map((src, idx) => ({
    src,
    type: 'neet',
    label: formatPosterAlt(src, 'Best Solution NEET-UG', idx),
    badge: 'NEET-UG',
    badgeColor: '#00A3FF',
  }));

  const allItems = [...jeeItems, ...neetItems];

  const displayItems =
    filter === 'jee' ? jeeItems : filter === 'neet' ? neetItems : allItems;

  const statsList = resultsData?.stats || [];
  const spotlights = resultsData?.spotlights || [];

  return (
    <div className="bg-white min-h-screen">
      {/* ============ 1. HERO SECTION ============ */}
      <section className="pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D32F2F]/30 bg-[#FFEBEE] text-[#D32F2F] px-4 py-1.5 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Trophy size={14} className="text-[#D32F2F]" aria-hidden="true" />
            HALL OF FAME · VERIFIED RESULTS
          </div>

          {/* Heading */}
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-[#0A0A0A] leading-[1.05]">
            Results That <span className="text-[#D32F2F]">Speak Volumes.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {resultsData?.subheading ||
              'Every result below is from a verified student of Best Solution, Vijay Nagar, Indore. Real ranks forged through rigorous mentorship.'}
          </p>

          {/* Authenticity guarantee badge */}
          <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-100/80 px-4 py-1.5 rounded-full border border-slate-200">
            <ShieldCheck size={15} className="text-[#2E7D32]" aria-hidden="true" />
            100% Genuine Student Ranks &amp; Scores
          </div>
        </div>

        {/* ============ 2. STATS BAR ============ */}
        <div className="mt-12 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {statsList.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 lg:p-6 text-center hover:border-slate-300 transition-colors shadow-sm flex flex-col justify-center items-center"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#D32F2F] tracking-tight whitespace-nowrap">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ 3. TOP ACHIEVERS SPOTLIGHT TIER ============ */}
      {spotlights.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D32F2F]">
              <Sparkles size={14} aria-hidden="true" /> Star Performers
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0A0A0A] tracking-tight mt-1">
              Top Rankers Spotlight
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {spotlights.map((spot, idx) => (
              <div
                key={`${spot.name}-${spot.exam}-${idx}`}
                className="group relative rounded-3xl bg-gradient-to-b from-white to-slate-50 border-2 border-slate-200/90 hover:border-[#D32F2F] p-6 sm:p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Top Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white shadow-sm"
                    style={{ backgroundColor: spot.accent || '#D32F2F' }}
                  >
                    <Medal size={13} aria-hidden="true" /> {spot.badge || 'Star Performer'}
                  </span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {spot.exam}
                  </span>
                </div>

                {/* Main Card Image Thumbnail */}
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 mb-5 flex items-center justify-center p-2">
                  <img
                    src={spot.image}
                    alt={`${spot.name} — ${spot.rank} (${spot.exam})`}
                    className="w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Student Details */}
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0A0A0A] tracking-tight group-hover:text-[#D32F2F] transition-colors">
                    {spot.rank}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mt-1">
                    {spot.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    {spot.batch}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============ 4. MAIN RESULTS GALLERY WITH FILTER CHIPS ============ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-100">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A0A0A] tracking-tight">
              Complete Hall of Fame
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Top rankers and achievers from our IIT-JEE and NEET programs.
            </p>
          </div>

          {/* Filter Chips */}
          <div
            role="group"
            aria-label="Filter results by exam"
            className="inline-flex flex-wrap items-center p-1.5 rounded-full bg-slate-100 border border-slate-200 shadow-inner"
          >
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold rounded-full transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-white text-[#D32F2F] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Results ({allItems.length})
            </button>
            <button
              type="button"
              aria-pressed={filter === 'jee'}
              onClick={() => setFilter('jee')}
              className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold rounded-full transition-all duration-200 ${
                filter === 'jee'
                  ? 'bg-[#D32F2F] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              IIT-JEE ({jeeItems.length})
            </button>
            <button
              type="button"
              aria-pressed={filter === 'neet'}
              onClick={() => setFilter('neet')}
              className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold rounded-full transition-all duration-200 ${
                filter === 'neet'
                  ? 'bg-[#00A3FF] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              NEET Medical ({neetItems.length})
            </button>
          </div>
        </div>

        {/* Posters Grid (5 in a row on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-5">
          {displayItems.map((item, idx) => (
            <div
              key={`${item.type}-${item.src || idx}`}
              className="group relative rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-2 sm:p-2.5 shadow-sm hover:shadow-xl hover:border-[#D32F2F] transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center justify-center aspect-[3/4]"
            >
              {/* Category Badge */}
              <div className="absolute top-3 right-3 z-10">
                <span
                  className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white shadow-sm backdrop-blur-sm"
                  style={{ backgroundColor: item.badgeColor }}
                >
                  {item.badge}
                </span>
              </div>

              {/* Poster Image */}
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-contain rounded-xl sm:rounded-2xl bg-white select-none transition-transform duration-300 group-hover:scale-102"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ============ 5. HIGH-CONVERSION BOTTOM CTA ============ */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
        <div className="relative rounded-3xl bg-gradient-to-r from-slate-950 via-[#0A0A0A] to-slate-900 text-white p-8 sm:p-14 lg:p-16 overflow-hidden shadow-2xl border border-white/10 text-center">
          {/* Ambient light glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D32F2F]/20 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#00A3FF]/20 blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FFC107] backdrop-blur-sm mb-6">
              <Sparkles size={14} aria-hidden="true" /> ADMISSIONS OPEN 2027–28
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Ready to See Your Name on the Hall of Fame?
            </h2>

            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Join Indore&apos;s most focused coaching batches for IIT-JEE, NEET, and Foundation. Learn from experienced faculties with structured daily doubt clearing.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 rounded-full bg-[#D32F2F] hover:bg-[#B71C1C] text-white px-8 py-4 text-sm font-bold transition-all duration-200 shadow-lg shadow-[#D32F2F]/30 hover:-translate-y-0.5"
              >
                Apply for Admission <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 text-white hover:bg-white hover:text-slate-950 px-8 py-4 text-sm font-bold transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
