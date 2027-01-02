import { useState } from 'react';
import settingsData from '../content/settings.json';

function Field({ label, htmlFor, required = false, children }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="block text-xs font-semibold uppercase tracking-widest text-slate-600 mb-1.5">
        {label} {required && <span className="text-[#D32F2F]" aria-hidden="true">*</span>}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  'w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-base md:text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20 focus:border-[#D32F2F] transition-colors';

const normalizeIndianPhone = (value = '') => {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquiryForm({
  title = 'Book a free demo class',
  subtitle = 'Share your details below and continue on WhatsApp to connect directly with our counsellor.',
}) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '', phone: '', email: '', grade: '', course: '', message: '',
  });

  const update = (key) => (e) => {
    setError('');
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const phoneNormalized = normalizeIndianPhone(form.phone);
    if (!form.name.trim()) {
      return setError('Please enter your full name.');
    }
    if (phoneNormalized.length !== 10) {
      return setError('Please enter a valid 10-digit mobile number.');
    }
    if (form.email.trim() && !EMAIL_RE.test(form.email.trim())) {
      return setError('Please enter a valid email address or leave it blank.');
    }

    setSubmitted(true);
  };

  const phoneDigits = normalizeIndianPhone(settingsData?.phone || '');
  const whatsappNumber =
    phoneDigits.length === 10
      ? `91${phoneDigits}`
      : (settingsData?.phone || '').replace(/\D/g, '');
  const normalizedFormPhone = normalizeIndianPhone(form.phone);

  const whatsappMessage = [
    'Hello Best Solution Coaching, I would like to enquire about a demo class.',
    form.name.trim() && `Name: ${form.name.trim()}`,
    normalizedFormPhone && `Mobile: ${normalizedFormPhone}`,
    form.email.trim() && `Email: ${form.email.trim()}`,
    form.grade && `Class: ${form.grade}`,
    form.course && `Course: ${form.course}`,
    form.message.trim() && `Message: ${form.message.trim()}`,
  ].filter(Boolean).join('\n');

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : null;
  const telHref = settingsData?.phoneLink || (whatsappNumber ? `tel:+${whatsappNumber}` : null);

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-black/10 bg-white shadow-sm p-8 sm:p-10 text-center flex flex-col items-center justify-center"
      >
        <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-4 text-2xl font-bold" aria-hidden="true">
          ✓
        </div>
        <h3 className="text-2xl font-black text-[#0A0A0A] tracking-tight">
          Enquiry Ready!
        </h3>
        <p className="mt-2 text-sm text-slate-600 max-w-md">
          Thank you <span className="font-semibold text-black">{form.name.trim()}</span>. Tap below to send your details on WhatsApp so our counsellor can reach you at <span className="font-mono font-semibold text-black">{normalizedFormPhone}</span>.
        </p>
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-emerald-600 text-white px-6 py-3 text-sm font-bold hover:bg-emerald-700 transition-colors"
          >
            Send Enquiry on WhatsApp
          </a>
        )}
        {settingsData?.phone && telHref && (
          <a
            href={telHref}
            className="mt-3 text-xs font-semibold text-slate-600 hover:text-[#D32F2F] transition-colors"
          >
            Or call us at {settingsData.phone}
          </a>
        )}
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setError('');
            setForm({ name: '', phone: '', email: '', grade: '', course: '', message: '' });
          }}
          className="mt-5 text-xs font-bold uppercase tracking-wider text-[#D32F2F] hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="rounded-3xl border border-black/10 bg-white shadow-sm p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="mb-6">
        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A0A0A]">
          {title}
        </h3>
        <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-[#D32F2F]"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full Name" htmlFor="enquiry-name" required>
          <input
            id="enquiry-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Aditya Bhardwaj"
            className={inputClass}
            value={form.name}
            onChange={update('name')}
          />
        </Field>
        <Field label="Mobile" htmlFor="enquiry-phone" required>
          <input
            id="enquiry-phone"
            type="tel"
            name="phone"
            inputMode="numeric"
            autoComplete="tel"
            required
            maxLength={16}
            placeholder="94259 59956"
            className={`${inputClass} font-mono`}
            value={form.phone}
            onChange={update('phone')}
          />
        </Field>
        <Field label="Email (optional)" htmlFor="enquiry-email">
          <input
            id="enquiry-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
            value={form.email}
            onChange={update('email')}
          />
        </Field>
        <Field label="Class / Grade" htmlFor="enquiry-grade">
          <select
            id="enquiry-grade"
            name="grade"
            className={inputClass}
            value={form.grade}
            onChange={update('grade')}
          >
            <option value="">Select…</option>
            {(settingsData?.gradeOptions || []).map((g, gIdx) => {
              const gText = typeof g === 'string' ? g : g?.grade || Object.values(g || {})[0] || '';
              return <option key={gText || gIdx} value={gText}>{gText}</option>;
            })}
          </select>
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Interested in" htmlFor="enquiry-course">
          <select
            id="enquiry-course"
            name="course"
            className={inputClass}
            value={form.course}
            onChange={update('course')}
          >
            <option value="">Select course…</option>
            {(settingsData?.courseOptions || []).map((c, cIdx) => {
              const cText = typeof c === 'string' ? c : c?.course || Object.values(c || {})[0] || '';
              return <option key={cText || cIdx} value={cText}>{cText}</option>;
            })}
          </select>
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Message (optional)" htmlFor="enquiry-message">
          <textarea
            id="enquiry-message"
            name="message"
            rows={3}
            placeholder="Anything you'd like our counsellor to know..."
            className={`${inputClass} resize-none`}
            value={form.message}
            onChange={update('message')}
          />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-[#D32F2F] text-white py-3.5 text-sm font-bold hover:bg-[#B71C1C] transition-colors"
      >
        Continue on WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">
        Your details are not stored on this page — next step opens WhatsApp to message our counsellor directly.
      </p>
    </form>
  );
}
