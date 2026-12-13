import React, { useState } from 'react';
import {
  ShieldCheck,
  Mail,
  BookOpen,
  AlertCircle,
  FileText,
  CheckCircle2,
  Loader2,
  Send,
  Calculator,
} from 'lucide-react';
import { submitLeadToGoogleSheet } from '../services/leadService';

export function AboutPage() {
  return (
    <article className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <div className="space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
          <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
          <span>Financial Education Initiative · Niveshala &amp; Prosperity Junction</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          About MutualFund Calculators
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Transparent, zero-signup financial planning tools built to help retail investors understand compounding, inflation, and disciplined wealth creation.
        </p>
      </div>

      <div className="fintech-card p-6 sm:p-8 space-y-4 text-sm text-slate-600 leading-relaxed">
        <h2 className="text-lg font-bold text-slate-900">Our Mission</h2>
        <p>
          <strong>MutualFund Calculators</strong> (a Niveshala / Prosperity Junction financial education initiative) provides free, real-time calculators and educational insights so everyday investors can visualize how monthly SIPs, annual step-ups, compounding time horizons, and inflation shape long-term wealth.
        </p>
        <p>
          Wealth creation requires both sound arithmetic and behavioral discipline. Our goal is to replace guesswork with clear, verifiable formulas—helping investors avoid costly delays, compare post-tax returns honestly, and prepare informed questions before choosing mutual fund schemes or consulting a registered advisor.
        </p>
      </div>

      <div className="fintech-card p-6 sm:p-8 space-y-4 text-sm text-slate-600 leading-relaxed">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-slate-900">Calculation Methodology &amp; Precision</h2>
        </div>
        <ul className="space-y-2.5 list-disc pl-5">
          <li>
            <strong>SIP &amp; Step-Up SIP:</strong> Uses monthly compounding (annuity-due convention where installments are invested at the start of each month), matching standard Indian AMC &amp; industry calculators.
          </li>
          <li>
            <strong>Lumpsum &amp; CAGR:</strong> Uses annual compounding <code>A = P × (1 + r)^t</code>; XIRR solves exact irregular cash-flow dates using Newton-Raphson iteration.
          </li>
          <li>
            <strong>Privacy First:</strong> All calculations and saved scenarios run locally in your browser (including offline PWA mode) without sending your financial inputs to external servers unless you explicitly request a custom plan.
          </li>
        </ul>
      </div>
    </article>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await submitLeadToGoogleSheet({
      name: name.trim(),
      email: email.trim(),
      phone: phone.replace(/[^0-9]/g, '').slice(-10),
      calculatorType: 'Contact Us Inquiry',
      notes: message.trim(),
    });
    setLoading(false);
    setStatusMessage(res.message || 'Thank you! Your message has been recorded.');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <article className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      <div className="space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
          <Mail className="w-3.5 h-3.5 text-emerald-600" />
          <span>Get in Touch</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Questions about a calculator formula, partnership inquiry, or feature suggestion? Send us a note below.
        </p>
      </div>

      <div className="fintech-card p-6 sm:p-8 space-y-6">
        {statusMessage ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h2 className="text-lg font-bold text-slate-900">Message Received</h2>
            <p className="text-sm text-slate-600">{statusMessage}</p>
            <button
              type="button"
              onClick={() => setStatusMessage('')}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium"
              />
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Message
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your feedback, question, or suggestion..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 inline-flex items-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{loading ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        )}
      </div>
    </article>
  );
}

export function PrivacyPage() {
  return (
    <article className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      <div className="space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Data Protection</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Privacy Policy</h1>
      </div>

      <div className="fintech-card p-6 sm:p-8 space-y-4 text-sm text-slate-600 leading-relaxed">
        <p>
          This privacy policy sets out how <strong>MutualFund Calculators</strong> (operated by <strong>Prosperity Junction</strong>) uses and protects any information you share when using <code>https://mutualfundcalculators.com</code>.
        </p>
        <h2 className="text-base font-bold text-slate-900 pt-2">1. Local Calculator Calculations</h2>
        <p>
          All financial simulations (SIP, Step-Up, SWP, ELSS, XIRR, Lumpsum, EMI, Insurance) run entirely in your browser. Saved scenarios are stored strictly in your own browser&apos;s <code>localStorage</code> and are never uploaded automatically.
        </p>
        <h2 className="text-base font-bold text-slate-900 pt-2">2. Information Voluntarily Submitted</h2>
        <p>
          When you submit a contact inquiry or request a personalized wealth blueprint, we collect only the name, phone number, email address, and calculated summary you choose to send. We never sell, distribute, or lease your personal information to third parties.
        </p>
        <h2 className="text-base font-bold text-slate-900 pt-2">3. Analytics &amp; Cookies</h2>
        <p>
          We use privacy-respecting aggregate web analytics to measure performance and improve our tools. You can disable cookies or clear site storage anytime via your browser settings.
        </p>
      </div>
    </article>
  );
}

export function TermsPage() {
  return (
    <article className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      <div className="space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          <FileText className="w-3.5 h-3.5 text-slate-600" />
          <span>Usage Terms</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Terms &amp; Conditions</h1>
      </div>

      <div className="fintech-card p-6 sm:p-8 space-y-4 text-sm text-slate-600 leading-relaxed">
        <p>
          By accessing <strong>mutualfundcalculators.com</strong> (maintained by Prosperity Junction / Niveshala), you agree to use the calculators and educational content solely for informational and personal planning purposes.
        </p>
        <h2 className="text-base font-bold text-slate-900 pt-2">Educational Estimations Only</h2>
        <p>
          Outputs generated by these calculators depend on user-supplied assumptions (expected return rate, inflation, tenure, and tax slab). Actual mutual fund returns vary with market conditions, expense ratios, and tax laws.
        </p>
        <h2 className="text-base font-bold text-slate-900 pt-2">Intellectual Property</h2>
        <p>
          All content, calculator interfaces, and educational material on this domain are the property of MutualFund Calculators / Prosperity Junction. You may share calculation links and printed reports for personal or advisory discussion use.
        </p>
      </div>
    </article>
  );
}

export function DisclaimerPage() {
  return (
    <article className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      <div className="space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
          <span>Regulatory &amp; Market Risk Notice</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Disclaimer</h1>
      </div>

      <div className="fintech-card p-6 sm:p-8 space-y-4 text-sm text-slate-600 leading-relaxed">
        <p className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-950 font-medium">
          Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. Past performance is not indicative of future returns.
        </p>
        <p>
          All calculators, comparison charts, tax illustrations, and quiz scores on <strong>mutualfundcalculators.com</strong> are designed strictly for educational and illustrative estimation. They do not constitute personalized investment, legal, or tax advice.
        </p>
        <p>
          Before making investment decisions, consider your risk tolerance, investment horizon, liquidity needs, and consult a qualified financial advisor or AMFI-registered mutual fund distributor.
        </p>
      </div>
    </article>
  );
}
