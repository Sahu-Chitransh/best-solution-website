import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, ArrowRight,
  ChevronLeft, ChevronRight, Download, Pause, Play,
} from 'lucide-react';
import GoalCard from '../components/GoalCard';
import coursesData from '../content/courses.json';
import settingsData from '../content/settings.json';
import SectionHeader from '../components/SectionHeader';
import EnquiryForm from '../components/EnquiryForm';
import { useScrollReveal } from '../hooks/useScrollReveal';
import heroData from '../content/hero.json';
import marqueeData from '../content/marquee.json';
import brochureData from '../content/brochure.json';
import testimonialsData from '../content/testimonials.json';
import resultsData from '../content/results.json';
import WhyUsSection from '../components/WhyUsSection';

const formatPosterLabel = (src, prefix, idx) => {
  const file = (src || '').split('/').pop()?.replace(/\.[^.]+$/, '') || '';
  const cleaned = file.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return cleaned && !/^\d+$/.test(cleaned)
    ? `${prefix} result: ${cleaned}`
    : `${prefix} achiever ${idx + 1}`;
};

/* ── Full-Width Hero Banner Carousel ── */
function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const slides = heroData?.slides || [];
  const slideCount = slides.length || 1;
  const autoplayInterval = heroData?.autoplayInterval || 4000;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slideCount);
  }, [slideCount]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slideCount) % slideCount);
  }, [slideCount]);

  const isPlaying = !userPaused && !interactionPaused && !prefersReducedMotion && slideCount > 1;

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(next, autoplayInterval);
    return () => clearInterval(id);
  }, [isPlaying, next, autoplayInterval]);

  // Touch swipe handlers
  const onTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0]?.clientX ?? null;
    touchEndX.current = null;
  };

  const onTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0]?.clientX ?? null;
  };

  const onTouchCancel = () => {
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const onTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      touchStartX.current = null;
      touchEndX.current = null;
      return;
    }
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      next();
    } else if (diff < -50) {
      prev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setInteractionPaused(false);
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-white select-none"
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onBlur={handleBlur}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchCancel}
      aria-roledescription="carousel"
      aria-label="Campus Brochure Highlights"
    >
      {/* Slides Container */}
      <div className="relative w-full h-[56.25vw] min-h-[220px] sm:h-[calc(100dvh-125px)] flex items-center justify-center bg-white">
        {slides.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={slide.id || slide.image || idx}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.alt || `Best Solution Banner ${idx + 1}`}
                className="w-full h-full object-cover object-center select-none"
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
              />
            </div>
          );
        })}
      </div>

      {/* Navigation arrows & controls */}
      {slideCount > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-slate-800 hover:text-[#D32F2F] transition-all backdrop-blur-md border border-slate-200 shadow-md"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-slate-800 hover:text-[#D32F2F] transition-all backdrop-blur-md border border-slate-200 shadow-md"
            aria-label="Next slide"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>

          {/* Bottom dots + Pause/Play */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-black/45 backdrop-blur-sm px-3 py-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id || idx}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === current ? 'true' : undefined}
                className={`h-2 rounded-full transition-all ${
                  idx === current ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
                aria-pressed={userPaused}
                className="ml-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 text-white transition-colors"
              >
                {userPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}

/* ── Marquee ── */
function Marquee() {
  const items = (marqueeData?.items || []).map((item) =>
    typeof item === 'string' ? item : item?.item || Object.values(item || {})[0] || ''
  );
  if (items.length === 0) return null;

  return (
    <div className="border-y border-black/10 bg-[#0A0A0A] text-white overflow-hidden">
      <div className="bs-marquee-track py-2.5 sm:py-3 whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
            className="flex items-center gap-14 pr-14 text-sm font-semibold uppercase tracking-widest"
          >
            {items.map((item, i) => (
              <span key={`${copy}-${item}-${i}`} className="flex items-center gap-14">
                <span>{item}</span>
                <span className="text-[#D32F2F]" aria-hidden="true">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Select Your Goal ── */
function GoalSelector() {
  const ref = useScrollReveal();
  const goals = coursesData?.goals || [];

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center" data-animate>
          <p className="text-lg sm:text-2xl font-black tracking-widest text-slate-500 uppercase">
            {coursesData?.heading || 'YOUR DREAM.'}
          </p>
          <h2 className="mt-1 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#0A1B39] uppercase">
            {coursesData?.subheading || 'OUR GUIDANCE.'}
          </h2>
          <div className="mt-3.5 flex items-center justify-center gap-3">
            <span className="w-8 sm:w-16 h-px bg-slate-200" aria-hidden="true" />
            <p className="text-sm sm:text-base font-semibold text-slate-500">
              {coursesData?.tagline || 'Choose your path to success'}
            </p>
            <span className="w-8 sm:w-16 h-px bg-slate-200" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-10 sm:mt-12 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {goals.map((goal, i) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              to={`/courses?goal=${goal.id}`}
              className={`bs-animate-hidden bs-stagger-${(i % 6) + 1}`}
              data-animate
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Results Moving Marquee ── */
function ResultsGallery() {
  const [activeTab, setActiveTab] = useState('jee');

  const rawImages = activeTab === 'jee' ? resultsData?.jee : resultsData?.neet;
  const images = (rawImages || []).map((img) =>
    typeof img === 'string' ? img : img?.image || Object.values(img || {})[0] || ''
  );
  const examLabel = activeTab === 'jee' ? 'IIT-JEE' : 'NEET-UG';

  const renderPoster = (src, idx, isClone = false) => {
    const label = formatPosterLabel(src, examLabel, idx);
    return (
      <Link
        key={`${activeTab}-${isClone ? 'clone' : 'orig'}-${src || idx}`}
        to="/results"
        tabIndex={isClone ? -1 : undefined}
        aria-hidden={isClone ? 'true' : undefined}
        aria-label={isClone ? undefined : `View ${label}`}
        className="flex-shrink-0 w-40 sm:w-44 md:w-52 aspect-[3/4] rounded-2xl overflow-hidden border border-slate-200/90 bg-white p-1.5 sm:p-2 shadow-sm hover:shadow-xl hover:border-[#D32F2F] hover:-translate-y-1.5 transition-all duration-300 group flex items-center justify-center"
      >
        <img
          src={src}
          alt={isClone ? '' : label}
          className="w-full h-full object-contain rounded-xl bg-white select-none transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
      </Link>
    );
  };

  return (
    <section className="bg-[#FAFAFA] border-y border-black/5 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Results"
          title="Results that speak louder than promises."
          description="Year after year, Best Solution students crack the toughest exams in India. Browse our top JEE and NEET achievers below."
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Results category"
          className="mt-10 flex items-center justify-center sm:justify-start gap-2 border-b border-black/10 pb-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'jee'}
            onClick={() => setActiveTab('jee')}
            className={`bs-tab px-6 py-3 text-sm font-bold uppercase tracking-widest transition-colors ${
              activeTab === 'jee'
                ? 'text-[#D32F2F] bs-tab-active'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            JEE Achievers ({resultsData?.jee?.length || 0})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'neet'}
            onClick={() => setActiveTab('neet')}
            className={`bs-tab px-6 py-3 text-sm font-bold uppercase tracking-widest transition-colors ${
              activeTab === 'neet'
                ? 'text-[#D32F2F] bs-tab-active'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            NEET Achievers ({resultsData?.neet?.length || 0})
          </button>
        </div>
      </div>

      {/* Horizontal Moving Marquee Ribbon */}
      <div className="relative mt-10 w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-36 bg-gradient-to-r from-[#FAFAFA] to-transparent z-10" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-36 bg-gradient-to-l from-[#FAFAFA] to-transparent z-10" aria-hidden="true" />

        <div
          key={activeTab}
          className="bs-marquee-track flex gap-5 py-4 select-none hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
          style={{ animationDuration: activeTab === 'jee' ? '65s' : '50s' }}
        >
          {images.map((src, idx) => renderPoster(src, idx, false))}
          {images.map((src, idx) => renderPoster(src, idx, true))}
        </div>
      </div>

      {/* Link to full results page */}
      <div className="mt-12 text-center px-4">
        <Link
          to="/results"
          className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white text-[#0A0A0A] hover:border-[#D32F2F] hover:text-[#D32F2F] px-8 py-3.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
        >
          View Full Hall of Fame &amp; All Results <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

/* ── Testimonials ── */
function TestimonialsSection() {
  const ref = useScrollReveal();
  return (
    <section className="bg-[#0A0A0A] text-white py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Real students · Real ranks"
          title="Voices from our teaching floor."
          dark
        />
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {(testimonialsData?.testimonials || []).map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className={`rounded-3xl bg-white/5 border border-white/10 p-7 hover:border-[#D32F2F] transition-colors bs-animate-hidden bs-stagger-${(i % 6) + 1}`}
              data-animate
            >
              <div className="flex items-center gap-4">
                {t.image ? (
                  <img
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#D32F2F]"
                    src={t.image}
                    loading="lazy"
                    decoding="async"
                    width="56"
                    height="56"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-[#D32F2F] flex items-center justify-center text-white font-bold text-lg border-2 border-[#D32F2F]" aria-hidden="true">
                    {t.initials}
                  </div>
                )}
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#FFC107]">
                    {t.tag}
                  </div>
                </div>
              </div>
              <p className="mt-6 text-slate-200 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/testimonials"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:bg-white hover:text-[#0A0A0A] px-6 py-3 text-sm font-bold transition-colors"
          >
            See all testimonials <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Pamphlet Banner ── */
function PamphletBanner() {
  const ref = useScrollReveal();
  const previewSrc = brochureData?.previewImage || brochureData?.image;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0A0A0A] py-24" ref={ref}>
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#D32F2F]/10 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#FFC107]/10 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div data-animate className="bs-animate-hidden">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D32F2F]/30 bg-[#D32F2F]/10 text-[#FF6659] px-3 py-1 text-xs font-semibold uppercase tracking-widest">
            <Sparkles size={14} aria-hidden="true" />
            {brochureData?.sessionLabel}
          </span>
          <h2 className="mt-6 text-4xl sm:text-5xl font-black tracking-tighter text-white">
            Our Latest{' '}
            <span className="text-[#D32F2F]">Brochure</span>
          </h2>
          <p className="mt-5 text-slate-400 leading-relaxed max-w-lg">
            {brochureData?.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {brochureData?.image && (
              <a
                href={brochureData.image}
                download
                className="inline-flex items-center gap-2 rounded-full bg-[#D32F2F] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#B71C1C] hover:-translate-y-0.5 transition-[transform,background-color] duration-200 shadow-sm"
              >
                <Download size={16} aria-hidden="true" />
                Download Brochure
              </a>
            )}
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-6 py-3.5 text-sm font-bold hover:bg-white hover:text-[#0A0A0A] transition-colors"
            >
              Apply Now <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Pamphlet Image */}
        {previewSrc && (
          <div data-animate className="bs-animate-hidden bs-stagger-2 flex justify-center">
            <div className="bs-pamphlet-glow rounded-2xl overflow-hidden border border-white/10 max-w-sm">
              <img
                alt={brochureData?.sessionLabel ? `Best Solution ${brochureData.sessionLabel} Brochure` : 'Best Solution Coaching Brochure'}
                className="w-full object-cover"
                src={previewSrc}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── CTA / Enquiry ── */
function CtaSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-start">
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#D32F2F] bg-[#FFEBEE] px-3 py-1 rounded-full">
          Admissions open · {settingsData?.sessionYear || '2027-28'}
        </span>
        <h2 className="mt-4 text-5xl font-black tracking-tighter">
          Ready to start?
          <br />
          <span className="text-[#D32F2F]">Book a free demo.</span>
        </h2>
        <p className="mt-5 text-slate-600 max-w-md leading-relaxed">
          Come sit in on a live class. Meet a faculty member. Take a 20-min diagnostic. If it&apos;s not for you — walk away, no questions asked.
        </p>
      </div>
      <EnquiryForm />
    </section>
  );
}

/* ── Home Page ── */
export default function Home() {
  return (
    <div>
      <HeroSlider />
      <Marquee />
      <GoalSelector />
      <WhyUsSection />
      <ResultsGallery />
      <TestimonialsSection />
      <PamphletBanner />
      <CtaSection />
    </div>
  );
}
