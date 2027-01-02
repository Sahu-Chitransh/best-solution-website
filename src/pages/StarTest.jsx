import { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  Sparkles,
  Phone,
  HelpCircle,
  Download,
  Share2,
  Check,
} from 'lucide-react';
import starTestData from '../content/starTest.json';
import StarTestForm from '../components/StarTestForm';
import StarTestMap from '../components/StarTestMap';

export default function StarTest() {
  const [shareState, setShareState] = useState('idle'); // 'idle' | 'copied' | 'error'
  const shareTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    };
  }, []);

  const showShareFeedback = (nextState) => {
    setShareState(nextState);
    if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    shareTimerRef.current = setTimeout(() => setShareState('idle'), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: starTestData?.title || 'STAR Scholarship Test',
          text: `${starTestData?.hindiTitle || ''} - 90% तक Scholarship व ₹5 Cr Pool. अभी Register करें!`,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
        console.warn('Share cancelled or unavailable', err);
      }
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        showShareFeedback('copied');
      } else {
        showShareFeedback('error');
      }
    } catch {
      showShareFeedback('error');
    }
  };

  const posterFull = starTestData?.images?.posterFull;
  const dates = starTestData?.dates || [];
  const contacts = starTestData?.contacts || [];

  return (
    <div className="bg-slate-50 min-h-screen text-[#0A0A0A]">
      {/* Top Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#8B0000] via-[#B71C1C] to-[#5C0000] text-white py-16 sm:py-24">
        {/* Glow & Sparkles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FFD700]/15 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#FF4500]/20 blur-3xl pointer-events-none" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#FFD700] text-xs font-bold uppercase tracking-widest mb-6">
                <Sparkles size={14} aria-hidden="true" />
                <span>BEST SOLUTION PRESENTS · {starTestData?.academicSession}</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                STAR SCHOLARSHIP <br />
                <span className="text-[#FFD700] drop-shadow-md">TEST &amp; REWARD</span>
              </h1>

              {/* Hindi Slogan */}
              {starTestData?.hindiTitle && (
                <p className="mt-4 text-lg sm:text-2xl font-bold text-amber-100 font-['Caveat',cursive] tracking-wide">
                  &ldquo;{starTestData.hindiTitle}&rdquo;
                </p>
              )}

              {/* Tagline */}
              {starTestData?.tagline && (
                <div className="mt-3 inline-block bg-white/10 backdrop-blur-sm border border-amber-400/30 px-4 py-2 rounded-xl text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                  {starTestData.tagline}
                </div>
              )}

              {/* Key Bullet Highlights */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
                  <div className="text-xs text-amber-200 uppercase font-bold tracking-wider">Scholarship</div>
                  <div className="text-xl sm:text-2xl font-black text-[#FFD700] mt-0.5">UPTO 90%</div>
                  <div className="text-[11px] text-white/80 mt-0.5">In Tuition Fee</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
                  <div className="text-xs text-amber-200 uppercase font-bold tracking-wider">Scholarship Pool</div>
                  <div className="text-xl sm:text-2xl font-black text-white mt-0.5">5.0 CR</div>
                  <div className="text-[11px] text-white/80 mt-0.5">In Classroom Program</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
                  <div className="text-xs text-amber-200 uppercase font-bold tracking-wider">Cash Rewards</div>
                  <div className="text-xl sm:text-2xl font-black text-[#FFD700] mt-0.5">2 LAKH</div>
                  <div className="text-[11px] text-white/80 mt-0.5">Total Excellence Award</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
                  <div className="text-xs text-amber-200 uppercase font-bold tracking-wider">Classes</div>
                  <div className="text-xl sm:text-2xl font-black text-white mt-0.5">VI to XI</div>
                  <div className="text-[11px] text-white/80 mt-0.5">Class 6th – 11th</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="#register"
                  className="px-8 py-4 rounded-full bg-[#FFD700] hover:bg-[#FFC700] text-[#8B0000] font-black text-sm sm:text-base tracking-wide shadow-xl shadow-amber-500/25 hover:scale-105 active:scale-95 transition-all"
                >
                  अभी रजिस्टर करें (REGISTER NOW) →
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/25 transition-all"
                >
                  {shareState === 'copied' ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span>लिंक कॉपी हुआ (Copied!)</span>
                    </>
                  ) : shareState === 'error' ? (
                    <>
                      <Share2 size={16} aria-hidden="true" />
                      <span>एड्रेस बार से कॉपी करें</span>
                    </>
                  ) : (
                    <>
                      <Share2 size={16} aria-hidden="true" />
                      <span>शेयर करें (Share)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Poster Visual */}
            {posterFull && (
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-400/40 max-w-sm group">
                  <img
                    src={posterFull}
                    alt="STAR Scholarship Test Poster"
                    className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-between text-white text-xs font-bold gap-2">
                    <span className="truncate">
                      📅 {dates.map((d) => d.date?.replace(/\s*\d{4}$/, '')).filter(Boolean).join(' · ') || '04 Oct · 25 Oct · 22 Nov'}
                    </span>
                    <a
                      href={posterFull}
                      download="Best-Solution-STAR-Scholarship-Test-Poster"
                      className="inline-flex items-center gap-1 text-amber-300 hover:text-white transition-colors shrink-0"
                    >
                      <Download size={14} aria-hidden="true" /> पोस्टर डाउनलोड
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Test Dates Ribbon */}
      {dates.length > 0 && (
        <section className="bg-amber-500 py-6 text-[#5C0000]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Calendar size={28} className="text-[#8B0000] flex-shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-base sm:text-lg font-black tracking-tight leading-tight">
                    TEST DATES · परीक्षा की तिथियाँ
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold opacity-90">
                    अपनी सुविधानुसार किसी भी एक तारीख को टेस्ट दे सकते हैं
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {dates.map((d, idx) => (
                  <div
                    key={d.label || idx}
                    className="px-4 py-2 rounded-xl bg-white/90 border border-[#8B0000]/15 shadow-sm text-center"
                  >
                    <div className="text-[10px] font-black uppercase tracking-widest text-[#8B0000]">
                      {d.label}
                    </div>
                    <div className="text-sm sm:text-base font-black text-[#0A0A0A]">
                      {d.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Container: Form + Map */}
      <section className="py-16 sm:py-24" id="register">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left 7 Columns: Registration Form */}
            <div className="lg:col-span-7">
              <StarTestForm />
            </div>

            {/* Right 5 Columns: Map & Helpline */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              {/* Interactive Examination Center Map */}
              <StarTestMap />

              {/* Direct Helpline */}
              {contacts.length > 0 && (
                <div className="rounded-3xl bg-white border border-slate-200/80 p-6 flex items-center gap-4 shadow-xl shadow-red-500/5">
                  <div className="w-12 h-12 rounded-full bg-[#D32F2F] text-white flex items-center justify-center flex-shrink-0 shadow-sm" aria-hidden="true">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500">
                      कॉल व सहायता हेल्पलाइन
                    </div>
                    <div className="font-black text-[#0A0A0A] text-base sm:text-lg flex flex-wrap gap-2 mt-0.5">
                      {contacts.map((c, idx) => (
                        <a
                          key={c.phone || idx}
                          href={c.link}
                          className="hover:text-[#D32F2F] transition-colors"
                        >
                          {c.phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-16 bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#D32F2F] uppercase mb-1">
              <HelpCircle size={16} aria-hidden="true" />
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A0A0A] tracking-tight">
              अक्सर पूछे जाने वाले प्रश्न (FAQ)
            </h3>

            <div className="mt-8 grid md:grid-cols-2 gap-6 text-sm text-slate-600">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-[#0A0A0A] text-base mb-2">
                  1. टेस्ट में कौन-कौन से छात्र भाग ले सकते हैं?
                </h4>
                <p>
                  वर्तमान में कक्षा 6वीं, 7वीं, 8वीं, 9वीं, 10वीं और 11वीं में पढ़ रहे सभी विद्यार्थी इस परीक्षा में भाग ले सकते हैं।
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-[#0A0A0A] text-base mb-2">
                  2. क्या इस टेस्ट के लिए कोई रजिस्ट्रेशन शुल्क (Fee) है?
                </h4>
                <p>
                  नहीं! STAR Scholarship Test 2027 में रजिस्ट्रेशन पूर्णतः निःशुल्क (FREE) है।
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-[#0A0A0A] text-base mb-2">
                  3. टेस्ट का सिलेबस क्या रहेगा?
                </h4>
                <p>
                  टेस्ट में विद्यार्थी की वर्तमान कक्षा के साइंस, गणित (Maths) और मेंटल एबिलिटी (Mental Aptitude) पर आधारित बहुविकल्पीय (MCQ) प्रश्न पूछे जाएंगे।
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-[#0A0A0A] text-base mb-2">
                  4. टेस्ट का रिजल्ट कब और कैसे मिलेगा?
                </h4>
                <p>
                  टेस्ट के 7 दिनों के भीतर रिजल्ट घोषित किया जाएगा और विद्यार्थी के रजिस्टर्ड मोबाइल नंबर व WhatsApp पर सूचित किया जाएगा।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
