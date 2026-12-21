import { Link } from 'react-router-dom';
import contactData from '../content/contact.json';

export default function TermsAndConditions() {
  return (
    <div className="bg-white min-h-screen pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-[#D32F2F]">Home</Link>
        <span>/</span>
        <span>Terms &amp; Conditions</span>
      </nav>

      <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#0A0A0A]">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-10 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">1. Website Use</h2>
          <p>
            By accessing <strong>www.bestsolution.ac.in</strong>, you agree to use its content,
            brochures, blog articles, and forms for lawful personal and educational purposes only.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">2. Admissions, Batches &amp; Fees</h2>
          <p>
            Batch schedules, syllabus calendars, fee structures, and seat availability are subject to
            change by Best Solution Coaching Classes, Vijay Nagar, Indore. Official enrollment terms
            and refund rules are provided in writing at the time of admission at our campus.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">3. Scholarships &amp; Rewards</h2>
          <p>
            STAR Scholarship Test discounts apply to tuition fees as per eligibility criteria, test
            scores, and announced phase dates. Scholarships are non-transferable and subject to
            institute verification.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">4. Intellectual Property</h2>
          <p>
            All logos, study notes, branding, graphics, and blog articles published on this site are
            owned by Best Solution Coaching Classes unless credited otherwise and may not be
            reproduced commercially without prior written permission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0A0A0A] mb-2">5. Contact</h2>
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
