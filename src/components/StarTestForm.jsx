import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, User, Phone, MapPin, School, Calendar, Upload, AlertCircle } from 'lucide-react';
import starTestData from '../content/starTest.json';

const ALLOWED_PHOTO_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

const normalizeIndianPhone = (value = '') => {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
};

const inputBaseClass =
  'w-full px-4 py-2.5 rounded-xl border border-slate-200 text-base md:text-sm focus:border-[#D32F2F] focus:ring-2 focus:ring-[#D32F2F]/10 outline-none transition-all';

export default function StarTestForm() {
  const [searchParams] = useSearchParams();
  const sourceParam = searchParams.get('src');

  const sources = starTestData?.sources || [];
  const classes = starTestData?.classes || [];
  const streams = starTestData?.streams || [];

  const pamphletSource =
    sources.find((s) => /pamphlet|poster/i.test(s)) || sources[0] || '';
  const defaultSource =
    sourceParam === 'pamphlet' ? pamphletSource : sources[0] || '';

  const supportRaw = String(
    starTestData?.whatsapp || starTestData?.contacts?.[1]?.phone || ''
  );
  const supportDigits = normalizeIndianPhone(supportRaw);
  const supportDisplay = supportRaw || supportDigits;
  const whatsappNumber =
    supportDigits.length === 10 ? `91${supportDigits}` : supportRaw.replace(/\D/g, '');
  const supportTelHref = whatsappNumber ? `tel:+${whatsappNumber}` : null;

  const [form, setForm] = useState({
    fullName: '',
    grade: classes.includes('10th') ? '10th' : classes[0] || '',
    schoolName: '',
    parentName: '',
    mobile: '',
    whatsapp: '',
    sameAsMobile: true,
    city: 'Indore',
    district: 'Indore',
    state: 'Madhya Pradesh',
    dob: '',
    targetStream: streams[0] || 'IIT-JEE',
    source: defaultSource,
    declaration: false,
  });

  const [photoName, setPhotoName] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [submitFailed, setSubmitFailed] = useState(false);

  useEffect(() => {
    if (sourceParam === 'pamphlet' && pamphletSource) {
      setForm((prev) => ({ ...prev, source: pamphletSource }));
    }
  }, [sourceParam, pamphletSource]);

  const handleChange = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => {
      const next = { ...prev, [field]: val };
      if (field === 'mobile' && prev.sameAsMobile) {
        next.whatsapp = val;
      }
      if (field === 'sameAsMobile' && val) {
        next.whatsapp = prev.mobile;
      }
      return next;
    });
  };

  const handlePhotoChange = (e) => {
    setPhotoError('');
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoName('');
      return;
    }
    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoName('');
      setPhotoError('कृपया केवल JPG, PNG या WebP फोटो चुनें।');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoName('');
      setPhotoError('फोटो का आकार 5 MB से कम होना चाहिए।');
      e.target.value = '';
      return;
    }
    setPhotoName(file.name);
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
    setSubmitFailed(false);
    setPhotoError('');
    setForm({
      fullName: '',
      grade: classes.includes('10th') ? '10th' : classes[0] || '',
      schoolName: '',
      parentName: '',
      mobile: '',
      whatsapp: '',
      sameAsMobile: true,
      city: 'Indore',
      district: 'Indore',
      state: 'Madhya Pradesh',
      dob: '',
      targetStream: streams[0] || 'IIT-JEE',
      source: defaultSource,
      declaration: false,
    });
    setPhotoName('');
  };

  const buildFallbackWhatsappHref = () => {
    if (!whatsappNumber) return null;
    const msg = [
      'Hello Best Solution Coaching, I want to register for STAR Scholarship Test.',
      form.fullName.trim() && `Student: ${form.fullName.trim()}`,
      form.grade && `Class: ${form.grade}`,
      form.schoolName.trim() && `School: ${form.schoolName.trim()}`,
      form.parentName.trim() && `Parent: ${form.parentName.trim()}`,
      normalizeIndianPhone(form.mobile) && `Mobile: ${normalizeIndianPhone(form.mobile)}`,
      !form.sameAsMobile &&
        normalizeIndianPhone(form.whatsapp) &&
        `WhatsApp: ${normalizeIndianPhone(form.whatsapp)}`,
      form.city.trim() && `City: ${form.city.trim()}`,
      form.district.trim() && `District: ${form.district.trim()}`,
      form.state && `State: ${form.state}`,
      form.targetStream && `Target Stream: ${form.targetStream}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitFailed(false);

    const mobileNormalized = normalizeIndianPhone(form.mobile);
    const whatsappNormalized = form.sameAsMobile
      ? mobileNormalized
      : normalizeIndianPhone(form.whatsapp);

    if (!form.fullName.trim()) return setError('कृपया विद्यार्थी का पूरा नाम दर्ज करें');
    if (mobileNormalized.length !== 10) {
      return setError('कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें');
    }
    if (!form.sameAsMobile && whatsappNormalized.length !== 10) {
      return setError('कृपया मान्य 10 अंकों का WhatsApp नंबर दर्ज करें');
    }
    if (!form.schoolName.trim()) return setError('कृपया स्कूल का नाम दर्ज करें');
    if (!form.parentName.trim()) return setError('कृपया माता/पिता/अभिभावक का नाम दर्ज करें');
    if (!form.city.trim()) return setError('कृपया शहर का नाम दर्ज करें');
    if (!form.district.trim()) return setError('कृपया जिला का नाम दर्ज करें');
    if (!form.declaration) return setError('कृपया घोषणा पत्र (Declaration) स्वीकार करें');

    const webhookUrl = starTestData?.googleSheetWebhookUrl;
    if (!webhookUrl) {
      setSubmitFailed(true);
      return setError(
        `ऑनलाइन पंजीकरण सेवा अभी उपलब्ध नहीं है। कृपया WhatsApp या कॉल${supportDisplay ? ` (${supportDisplay})` : ''} के माध्यम से पंजीकरण करें।`
      );
    }

    setSubmitting(true);

    const submissionData = {
      fullName: form.fullName.trim(),
      grade: form.grade,
      schoolName: form.schoolName.trim(),
      parentName: form.parentName.trim(),
      mobile: mobileNormalized,
      whatsapp: whatsappNormalized,
      city: form.city.trim(),
      district: form.district.trim(),
      state: form.state,
      dob: form.dob || 'Not provided',
      targetStream: form.targetStream,
      source: form.source,
      photoName: photoName || 'No photo',
      submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    try {
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(submissionData),
      });

      setSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitFailed(true);
      setError(
        `पंजीकरण ऑनलाइन सबमिट नहीं हो सका। कृपया पुनः प्रयास करें, WhatsApp पर विवरण भेजें${supportDisplay ? ` या ${supportDisplay} पर कॉल करें।` : '।'}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-red-100 bg-white p-8 sm:p-12 text-center shadow-xl shadow-red-500/5 max-w-2xl mx-auto"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5 text-3xl font-black" aria-hidden="true">
          ✓
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-[#D32F2F] text-xs font-bold uppercase tracking-widest mb-3">
          STAR Scholarship Test 2027
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-[#0A0A0A] tracking-tight">
          पंजीकरण अनुरोध प्राप्त हुआ!
        </h3>
        <p className="mt-1 text-sm font-semibold text-slate-500">
          Registration Request Submitted!
        </p>

        <div className="mt-6 p-5 rounded-2xl bg-slate-50 border border-slate-200/80 text-left space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">विद्यार्थी का नाम:</span>
            <span className="font-bold text-[#0A0A0A] text-right">{form.fullName}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">कक्षा (Class):</span>
            <span className="font-bold text-[#D32F2F] text-right">{form.grade}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">मोबाइल नंबर:</span>
            <span className="font-bold text-[#0A0A0A] text-right font-mono">{normalizeIndianPhone(form.mobile)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">स्कूल:</span>
            <span className="font-bold text-[#0A0A0A] text-right">{form.schoolName}</span>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-600 leading-relaxed">
          धन्यवाद <strong className="text-black">{form.fullName}</strong>! आपका पंजीकरण विवरण भेज दिया गया है।
          Best Solution की काउंसलिंग टीम एडमिट कार्ड और टेस्ट स्लॉट की जानकारी के लिए जल्द ही आपसे फ़ोन व WhatsApp पर संपर्क करेगी। कृपया परीक्षा केंद्र पर 1 पासपोर्ट साइज़ फोटो साथ लाएँ।
        </p>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-4">
          {starTestData?.venue?.mapUrl && (
            <a
              href={starTestData.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D32F2F] text-white font-bold text-sm hover:bg-[#B71C1C] transition-colors shadow-sm"
            >
              <MapPin size={16} aria-hidden="true" />
              सेंटर का मैप देखें (Directions)
            </a>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#D32F2F] transition-colors py-2"
          >
            एक और रजिस्ट्रेशन करें (New Registration)
          </button>
        </div>
      </div>
    );
  }

  const fallbackWhatsappHref = submitFailed ? buildFallbackWhatsappHref() : null;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-red-100 p-6 sm:p-10 shadow-2xl shadow-red-950/5 relative"
    >
      {/* Header */}
      <div className="border-b border-slate-100 pb-5 mb-6">
        <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#D32F2F] uppercase mb-1">
          <CheckCircle2 size={15} aria-hidden="true" />
          ONLINE STUDENT REGISTRATION
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-[#0A0A0A] tracking-tight">
          विद्यार्थी पंजीकरण फॉर्म (2027–28)
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          कृपया सभी अनिवार्य (*) जानकारी सही-सही भरें ताकि टेस्ट और स्कॉलरशिप की जानकारी आप तक पहुँच सके।
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-[#D32F2F] text-xs sm:text-sm space-y-3 font-medium"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle size={18} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
          {submitFailed && (fallbackWhatsappHref || supportTelHref) && (
            <div className="flex flex-wrap items-center gap-3 pl-7">
              {fallbackWhatsappHref && (
                <a
                  href={fallbackWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
                >
                  Send via WhatsApp
                </a>
              )}
              {supportTelHref && (
                <a
                  href={supportTelHref}
                  className="text-xs font-bold underline hover:text-[#B71C1C]"
                >
                  Call {supportDisplay}
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* 1. Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="star-full-name"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            1. विद्यार्थी का पूरा नाम <span className="text-[#D32F2F]">*</span>
          </label>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" aria-hidden="true" />
            <input
              id="star-full-name"
              type="text"
              required
              autoComplete="name"
              value={form.fullName}
              onChange={handleChange('fullName')}
              placeholder="Full Name (e.g. Rahul Sharma)"
              className={`${inputBaseClass} pl-10`}
            />
          </div>
        </div>

        {/* 2. Current Grade */}
        <div className="sm:col-span-2">
          <span
            id="star-grade-label"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            2. वर्तमान कक्षा (Current Class) <span className="text-[#D32F2F]">*</span>
          </span>
          <div
            role="radiogroup"
            aria-labelledby="star-grade-label"
            className="grid grid-cols-3 sm:grid-cols-6 gap-2"
          >
            {classes.map((cls) => (
              <button
                type="button"
                role="radio"
                aria-checked={form.grade === cls}
                key={cls}
                onClick={() => setForm((p) => ({ ...p, grade: cls }))}
                className={`py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                  form.grade === cls
                    ? 'bg-[#D32F2F] border-[#D32F2F] text-white shadow-md'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cls} वीं
              </button>
            ))}
          </div>
        </div>

        {/* 3. School Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="star-school-name"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            3. स्कूल का नाम (School Name) <span className="text-[#D32F2F]">*</span>
          </label>
          <div className="relative">
            <School size={16} className="absolute left-3.5 top-3.5 text-slate-400" aria-hidden="true" />
            <input
              id="star-school-name"
              type="text"
              required
              value={form.schoolName}
              onChange={handleChange('schoolName')}
              placeholder="e.g. DPS Indore / St. Paul / Govt. School"
              className={`${inputBaseClass} pl-10`}
            />
          </div>
        </div>

        {/* 4. Parent Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="star-parent-name"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            4. माता / पिता / अभिभावक का नाम <span className="text-[#D32F2F]">*</span>
          </label>
          <input
            id="star-parent-name"
            type="text"
            required
            value={form.parentName}
            onChange={handleChange('parentName')}
            placeholder="Father's / Mother's Name"
            className={inputBaseClass}
          />
        </div>

        {/* 5. Student Mobile */}
        <div>
          <label
            htmlFor="star-mobile"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            5. विद्यार्थी का मोबाइल नंबर <span className="text-[#D32F2F]">*</span>
          </label>
          <div className="relative">
            <Phone size={16} className="absolute left-3.5 top-3.5 text-slate-400" aria-hidden="true" />
            <input
              id="star-mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              required
              maxLength={16}
              value={form.mobile}
              onChange={handleChange('mobile')}
              placeholder="10-digit Mobile No."
              className={`${inputBaseClass} pl-10 font-mono`}
            />
          </div>
        </div>

        {/* 6. WhatsApp Number */}
        <div>
          <div className="flex items-center justify-between mb-1.5 gap-2">
            <label
              htmlFor="star-whatsapp"
              className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
            >
              6. WhatsApp नंबर
            </label>
            <label
              htmlFor="star-same-whatsapp"
              className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 cursor-pointer"
            >
              <input
                id="star-same-whatsapp"
                type="checkbox"
                checked={form.sameAsMobile}
                onChange={handleChange('sameAsMobile')}
                className="rounded border-slate-300 text-[#D32F2F] focus:ring-[#D32F2F]"
              />
              मोबाइल जैसा ही
            </label>
          </div>
          <input
            id="star-whatsapp"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={16}
            disabled={form.sameAsMobile}
            value={form.sameAsMobile ? form.mobile : form.whatsapp}
            onChange={handleChange('whatsapp')}
            placeholder="10-digit WhatsApp No."
            className={`${inputBaseClass} font-mono disabled:bg-slate-50 disabled:text-slate-500`}
          />
        </div>

        {/* 7. City */}
        <div>
          <label
            htmlFor="star-city"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            7. शहर (City) <span className="text-[#D32F2F]">*</span>
          </label>
          <input
            id="star-city"
            type="text"
            required
            value={form.city}
            onChange={handleChange('city')}
            placeholder="City"
            className={inputBaseClass}
          />
        </div>

        {/* 8. District */}
        <div>
          <label
            htmlFor="star-district"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            8. जिला (District) <span className="text-[#D32F2F]">*</span>
          </label>
          <input
            id="star-district"
            type="text"
            required
            value={form.district}
            onChange={handleChange('district')}
            placeholder="District"
            className={inputBaseClass}
          />
        </div>

        {/* 9. State */}
        <div>
          <label
            htmlFor="star-state"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            9. राज्य (State) <span className="text-[#D32F2F]">*</span>
          </label>
          <select
            id="star-state"
            value={form.state}
            onChange={handleChange('state')}
            className={`${inputBaseClass} bg-white`}
          >
            <option value="Madhya Pradesh">Madhya Pradesh (मध्य प्रदेश)</option>
            <option value="Other">Other (अन्य राज्य)</option>
          </select>
        </div>

        {/* 10. Date of Birth */}
        <div>
          <label
            htmlFor="star-dob"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            10. विद्यार्थी की जन्मतिथि (DOB)
          </label>
          <div className="relative">
            <Calendar size={16} className="absolute left-3.5 top-3.5 text-slate-400" aria-hidden="true" />
            <input
              id="star-dob"
              type="date"
              value={form.dob}
              onChange={handleChange('dob')}
              className={`${inputBaseClass} pl-10 text-slate-700`}
            />
          </div>
        </div>

        {/* 11. Target Stream */}
        <div className="sm:col-span-2">
          <span
            id="star-stream-label"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            11. आगे किस क्षेत्र में रुचि है? (Target Stream) <span className="text-[#D32F2F]">*</span>
          </span>
          <div
            role="radiogroup"
            aria-labelledby="star-stream-label"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          >
            {streams.map((stream) => (
              <button
                type="button"
                role="radio"
                aria-checked={form.targetStream === stream}
                key={stream}
                onClick={() => setForm((p) => ({ ...p, targetStream: stream }))}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                  form.targetStream === stream
                    ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {stream}
              </button>
            ))}
          </div>
        </div>

        {/* 12. Source */}
        <div className="sm:col-span-2">
          <label
            htmlFor="star-source"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            12. आप STAR TEST के बारे में कैसे जानते हैं? (How did you know?)
          </label>
          <select
            id="star-source"
            value={form.source}
            onChange={handleChange('source')}
            className={`${inputBaseClass} bg-white`}
          >
            {sources.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        </div>

        {/* 13. Optional Photo Reference */}
        <div className="sm:col-span-2">
          <label
            htmlFor="star-photo"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            13. विद्यार्थी का फोटो (Optional · केवल संदर्भ नाम)
          </label>
          <label
            htmlFor="star-photo"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-[#D32F2F] bg-slate-50/50 cursor-pointer transition-colors"
          >
            <Upload size={16} className="text-slate-400 flex-shrink-0" aria-hidden="true" />
            <span className="text-xs text-slate-600 truncate">
              {photoName ? `चयनित फ़ाइल नाम: ${photoName}` : 'JPG/PNG/WebP चुनें (अधिकतम 5 MB)'}
            </span>
            <input
              id="star-photo"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handlePhotoChange}
              className="sr-only"
            />
          </label>
          <p className="mt-1.5 text-[11px] text-slate-500">
            नोट: फोटो ऑनलाइन अपलोड नहीं होती — केवल फ़ाइल का नाम दर्ज होता है। कृपया परीक्षा केंद्र पर 1 पासपोर्ट साइज़ फोटो साथ लाएँ।
          </p>
          {photoError && (
            <p role="alert" className="mt-1 text-xs font-medium text-[#D32F2F]">
              {photoError}
            </p>
          )}
        </div>
      </div>

      {/* Declaration Checkbox */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <label htmlFor="star-declaration" className="flex items-start gap-3 cursor-pointer select-none">
          <input
            id="star-declaration"
            type="checkbox"
            required
            checked={form.declaration}
            onChange={handleChange('declaration')}
            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#D32F2F] focus:ring-[#D32F2F]"
          />
          <span className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
            मैं दी गई जानकारी सही होने की पुष्टि करता/करती हूँ और <strong>STAR Scholarship Test 2027</strong> में भाग लेने के लिए सहमत हूँ।
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-full bg-gradient-to-r from-[#D32F2F] via-[#B71C1C] to-[#8B0000] text-white font-black text-sm sm:text-base tracking-wide shadow-lg shadow-red-500/25 hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {submitting ? (
            <span>पंजीकरण दर्ज किया जा रहा है...</span>
          ) : (
            <>
              <span>रजिस्ट्रेशन सबमिट करें (SUBMIT REGISTRATION)</span>
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
