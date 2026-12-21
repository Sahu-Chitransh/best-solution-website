import { Link } from 'react-router-dom';
import contactData from '../content/contact.json';

export default function PrivacyPolicy() {
  return (
    <div className="bg-white min-h-screen pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-[#D32F2F]">Home</Link>
        <span>/</span>
        <span>Privacy Policy</span>
      </nav>

      <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#0A0A0A]">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-10 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">1. Information We Collect</h2>
          <p>
            When you submit an enquiry, contact request, or STAR Scholarship Test registration on{' '}
            <strong>www.bestsolution.ac.in</strong>, Best Solution Coaching Classes may collect your
            name, parent/guardian name, class/grade, school name, target exam stream, city/state,
            mobile/WhatsApp number, email address, and any message or document voluntarily submitted.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">2. How We Use Your Information</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>To schedule free demo classes, academic counselling, and diagnostic sessions.</li>
            <li>To process STAR Scholarship Test registrations, admit details, and results.</li>
            <li>To communicate batch timings, admission updates, and academic support notices.</li>
            <li>To improve our website content and student experience.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">3. Data Protection &amp; Sharing</h2>
          <p>
            We do not sell or rent student or parent personal data to third-party marketers. Data is
            accessed only by authorized academic staff and secure service providers strictly needed
            to deliver counselling, forms, and communication services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">4. Student Photos &amp; Results</h2>
          <p>
            Student names, photographs, and exam ranks showcased on our website and social channels
            are published with student/guardian consent. If you wish to update or remove any detail,
            please reach out to our campus office.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">5. Contact for Privacy Requests</h2>
          <p>
            Best Solution Coaching Classes<br />
            {contactData.address}<br />
            Phone: <a href="tel:+919425959956" className="text-[#D32F2F] font-semibold">94259 59956</a> ·{' '}
            <a href="tel:07314080896" className="text-[#D32F2F] font-semibold">0731-4080896</a>
          </p>
        </section>
      </div>
    </div>
  );
}
