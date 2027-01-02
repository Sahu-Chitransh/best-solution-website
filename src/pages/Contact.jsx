import { useState } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, ArrowRight } from 'lucide-react';
import InstagramIcon from '../components/InstagramIcon';
import { useScrollReveal } from '../hooks/useScrollReveal';
import contactData from '../content/contact.json';

const phoneStr = (p) =>
  typeof p === 'string' ? p : (p && (p.phone || Object.values(p)[0])) || '';

const normalizeIndianPhone = (value = '') => {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const REVEAL_OPTS = {
  threshold: 0.05,
  rootMargin: '0px',
  hiddenClass: 'opacity-0 translate-y-8',
  visibleClass: 'opacity-100 translate-y-0',
  observeSelfWhenNoTargets: true,
};

const Contact = () => {
  const heroRef = useScrollReveal(REVEAL_OPTS);
  const leftColRef = useScrollReveal(REVEAL_OPTS);
  const rightColRef = useScrollReveal(REVEAL_OPTS);
  const mapRef = useScrollReveal(REVEAL_OPTS);

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError('');
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const mobileNormalized = normalizeIndianPhone(formData.mobile);
    if (!formData.name.trim()) {
      return setError('Please enter your full name.');
    }
    if (mobileNormalized.length !== 10) {
      return setError('Please enter a valid 10-digit mobile number.');
    }
    if (formData.email.trim() && !EMAIL_RE.test(formData.email.trim())) {
      return setError('Please enter a valid email address or leave it blank.');
    }
    if (!formData.message.trim()) {
      return setError('Please enter a brief message before continuing.');
    }

    setSubmitted(true);
  };

  const phones = contactData?.phones || [];
  const primaryPhone = phoneStr(phones[0]);
  const primaryPhoneDigits = normalizeIndianPhone(primaryPhone);
  const whatsappNumber =
    primaryPhoneDigits.length === 10
      ? `91${primaryPhoneDigits}`
      : primaryPhone.replace(/\D/g, '');
  const telHref = whatsappNumber ? `tel:+${whatsappNumber}` : null;

  const mobileNormalized = normalizeIndianPhone(formData.mobile);
  const whatsappMessage = [
    'Hello Best Solution Coaching, I have an enquiry.',
    formData.name.trim() && `Name: ${formData.name.trim()}`,
    mobileNormalized && `Mobile: ${mobileNormalized}`,
    formData.email.trim() && `Email: ${formData.email.trim()}`,
    formData.message.trim() && `Message: ${formData.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : null;

  const mapUrl = contactData?.mapUrl || 'https://maps.app.goo.gl/ewFXjaazTKUtD4Hs9';

  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      {/* 1. HERO */}
      <div
        ref={heroRef}
        className="mb-16 opacity-0 translate-y-8 transition-all duration-1000 ease-out"
      >
        <span className="inline-block text-[#D32F2F] bg-[#FFEBEE] rounded-full uppercase tracking-widest text-xs font-semibold px-3 py-1 mb-6">
          COME, SEE US
        </span>
        <h1 className="text-black font-black text-5xl sm:text-6xl md:text-7xl tracking-tighter leading-tight">
          Vijay Nagar, Indore.<br />
          <span className="text-[#D32F2F]">Walk-ins welcome.</span>
        </h1>
      </div>

      {/* 2. TWO-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* LEFT COLUMN */}
        <div
          ref={leftColRef}
          className="lg:col-span-4 space-y-4 opacity-0 translate-y-8 transition-all duration-1000 delay-200 ease-out"
        >
          {/* Card 1 */}
          <div className="rounded-2xl border border-black/8 bg-white p-6">
            <div className="w-10 h-10 rounded-full bg-[#FFEBEE] flex items-center justify-center mb-3">
              <MapPin className="text-[#D32F2F]" size={18} aria-hidden="true" />
            </div>
            <div className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mt-3">
              VISIT THE CAMPUS
            </div>
            <div className="font-bold text-[#0A0A0A] text-base mt-1">
              {contactData?.address}
            </div>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D32F2F] font-semibold text-sm mt-2 hover:underline inline-flex items-center gap-1"
            >
              Get directions <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>

          {/* Card 2 */}
          {phones.length > 0 && (
            <div className="rounded-2xl border border-black/8 bg-white p-6">
              <div className="w-10 h-10 rounded-full bg-[#FFEBEE] flex items-center justify-center mb-3">
                <Phone className="text-[#D32F2F]" size={18} aria-hidden="true" />
              </div>
              <div className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mt-3">
                CALL US
              </div>
              <div className="font-bold text-[#0A0A0A] text-base mt-1">
                {phones.map(phoneStr).filter(Boolean).join(' · ')}
              </div>
              {telHref && (
                <a
                  href={telHref}
                  className="text-[#D32F2F] font-semibold text-sm mt-2 hover:underline inline-flex items-center gap-1"
                >
                  Tap to call <ArrowRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {/* Card 3 */}
          {contactData?.email && (
            <div className="rounded-2xl border border-black/8 bg-white p-6">
              <div className="w-10 h-10 rounded-full bg-[#FFEBEE] flex items-center justify-center mb-3">
                <Mail className="text-[#D32F2F]" size={18} aria-hidden="true" />
              </div>
              <div className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mt-3">
                EMAIL
              </div>
              <div className="font-bold text-[#0A0A0A] text-base mt-1 break-all">
                {contactData.email}
              </div>
              <a
                href={`mailto:${contactData.email}`}
                className="text-[#D32F2F] font-semibold text-sm mt-2 hover:underline inline-flex items-center gap-1"
              >
                Send email <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Card 4 */}
          {contactData?.instagram?.url && (
            <div className="rounded-2xl border border-black/8 bg-white p-6">
              <div className="w-10 h-10 rounded-full bg-[#FFEBEE] flex items-center justify-center mb-3">
                <InstagramIcon className="text-[#D32F2F] w-[18px] h-[18px]" />
              </div>
              <div className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mt-3">
                INSTAGRAM
              </div>
              <div className="font-bold text-[#0A0A0A] text-base mt-1">
                {contactData.instagram?.handle}
              </div>
              <a
                href={contactData.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D32F2F] font-semibold text-sm mt-2 hover:underline inline-flex items-center gap-1"
              >
                Open profile <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div
          ref={rightColRef}
          className="lg:col-span-8 opacity-0 translate-y-8 transition-all duration-1000 delay-300 ease-out"
        >
          <div className="rounded-3xl border border-black/8 bg-white p-8 sm:p-10 h-full">
            <div className="text-[#D32F2F] text-xs font-mono font-semibold uppercase tracking-widest flex items-center gap-2 mb-3">
              <MessageSquare size={16} aria-hidden="true" />
              SEND A MESSAGE
            </div>
            <h2 className="text-3xl font-black text-[#0A0A0A] tracking-tight">
              Any question. Any hour.
            </h2>
            <p className="text-slate-500 text-sm mt-2 mb-8">
              Fill in your message below and continue on WhatsApp — or reach us directly by phone or email.
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#FFEBEE]/50 border border-[#D32F2F]/20 rounded-2xl p-8 text-center flex flex-col items-center justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#D32F2F] text-white flex items-center justify-center text-xl font-bold mb-4" aria-hidden="true">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-[#0A0A0A]">Message Ready!</h3>
                <p className="text-sm text-slate-600 mt-2 max-w-sm">
                  Thanks for reaching out, <span className="font-semibold text-black">{formData.name.trim()}</span>. Tap below to send your message directly on WhatsApp so our team can respond right away.
                </p>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 text-white px-6 py-3 text-sm font-bold hover:bg-emerald-700 transition-colors"
                  >
                    Send on WhatsApp <ArrowRight size={16} aria-hidden="true" />
                  </a>
                )}
                {primaryPhone && telHref && (
                  <a
                    href={telHref}
                    className="mt-3 text-xs font-semibold text-slate-600 hover:text-[#D32F2F] transition-colors"
                  >
                    Or call us at {primaryPhone}
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setError('');
                    setFormData({ name: '', mobile: '', email: '', message: '' });
                  }}
                  className="mt-5 text-xs font-bold uppercase tracking-wider text-[#D32F2F] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-[#D32F2F]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-500 mb-1.5 block">
                      NAME <span className="text-[#D32F2F]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-base md:text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20 focus:border-[#D32F2F] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-mobile" className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-500 mb-1.5 block">
                      MOBILE <span className="text-[#D32F2F]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-mobile"
                      type="tel"
                      name="mobile"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={16}
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="10-digit mobile"
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-base md:text-sm text-[#0A0A0A] font-mono placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20 focus:border-[#D32F2F] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-500 mb-1.5 block">
                    EMAIL (OPTIONAL)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-base md:text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20 focus:border-[#D32F2F] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-500 mb-1.5 block">
                    MESSAGE <span className="text-[#D32F2F]" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="What would you like to know?"
                    rows={4}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-base md:text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20 focus:border-[#D32F2F] transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#D32F2F] text-white rounded-full px-8 py-3.5 font-semibold text-sm flex items-center gap-2 hover:bg-[#B71C1C] transition-colors mt-6"
                >
                  Continue on WhatsApp <Send size={16} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* 3. MAP SECTION */}
      {contactData?.mapEmbed && (
        <div
          ref={mapRef}
          className="mt-16 mb-16 rounded-3xl overflow-hidden border border-black/8 h-[400px] relative opacity-0 translate-y-8 transition-all duration-1000 delay-400 ease-out"
        >
          <iframe
            src={contactData.mapEmbed}
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Location Map"
          />

          <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur rounded-xl border border-black/5 p-4 shadow-lg max-w-xs">
            <h3 className="font-bold text-[#0A0A0A]">{contactData.mapTitle || 'Best Solution'}</h3>
            <p className="text-sm text-slate-500 mt-1">
              {contactData.mapAddress}
            </p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D32F2F] font-semibold text-xs mt-2 hover:underline inline-flex items-center gap-1"
            >
              Open in Google Maps <ArrowRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
