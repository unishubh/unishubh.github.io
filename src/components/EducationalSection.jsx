import React, { useState } from 'react';
import {
  ChevronDown,
  HelpCircle,
  CheckCircle2,
  TrendingUp,
  ShieldAlert,
  ArrowRight,
  BookOpen,
  Calculator,
  Scale,
} from 'lucide-react';
import { SEO_CONFIG } from '../seo/seoConfig';

export default function EducationalSection() {
  const [openItems, setOpenItems] = useState({
    whatIsSip: true,
    rupeeCostAveraging: false,
    sipVsLumpsum: false,
  });
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const toggleItem = (key) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sipFaqs = SEO_CONFIG.sip.faqs || [];

  const illustrationRows = [
    { years: '5 Years', sip5k: '₹4.12 Lakh', sip10k: '₹8.25 Lakh', sip25k: '₹20.62 Lakh' },
    { years: '10 Years', sip5k: '₹11.62 Lakh', sip10k: '₹23.23 Lakh', sip25k: '₹58.08 Lakh' },
    { years: '15 Years', sip5k: '₹25.23 Lakh', sip10k: '₹50.46 Lakh', sip25k: '₹1.26 Crore' },
    { years: '20 Years', sip5k: '₹49.96 Lakh', sip10k: '₹99.91 Lakh', sip25k: '₹2.50 Crore' },
  ];

  return (
    <section className="mt-12 space-y-6" aria-label="Mutual Fund SIP Education and Reference Guide">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-600" />
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Mutual Fund Education, Formula &amp; Insights
          </h2>
        </div>
        <span className="text-xs font-semibold text-slate-600">Investor Guide</span>
      </div>

      {/* Formula & Worked Example (always visible for users and search crawlers) */}
      <div className="fintech-card p-6 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              How Mutual Fund SIP Returns Are Calculated (Formula &amp; Example)
            </h3>
            <p className="text-xs text-slate-500">
              Standard annuity-due compounding formula used by Indian mutual fund houses
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-2">
          <p className="font-mono text-sm sm:text-base font-semibold text-slate-900">
            M = P × (&#123;[1 + i]^n − 1&#125; / i) × (1 + i)
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
            <li><strong>M:</strong> Maturity amount you receive at the end of tenure</li>
            <li><strong>P:</strong> Monthly SIP investment amount</li>
            <li><strong>i:</strong> Periodic monthly rate (Annual Return ÷ 12 ÷ 100)</li>
            <li><strong>n:</strong> Total number of monthly SIP installments (Years × 12)</li>
          </ul>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          <strong>Worked Example:</strong> If you invest <strong>₹10,000 per month</strong> in an equity mutual fund for <strong>10 years</strong> (120 months) at an assumed <strong>12% annualized return</strong> (<em>i = 0.01</em>), your total invested amount is <strong>₹12,00,000</strong>, estimated wealth gain is <strong>₹11,23,391</strong>, and projected corpus is <strong>₹23,23,391</strong>.
        </p>

        {/* Quick Reference Illustration Table */}
        <div className="space-y-2 pt-1">
          <h4 className="text-sm font-bold text-slate-900">
            Mutual Fund SIP Return Illustration Table (at 12% Assumed Annual Return)
          </h4>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                  <th className="px-4 py-2.5">Investment Tenure</th>
                  <th className="px-4 py-2.5">₹5,000 / mo SIP</th>
                  <th className="px-4 py-2.5">₹10,000 / mo SIP</th>
                  <th className="px-4 py-2.5">₹25,000 / mo SIP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {illustrationRows.map((row) => (
                  <tr key={row.years} className="hover:bg-slate-50/70">
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{row.years}</td>
                    <td className="px-4 py-2.5">{row.sip5k}</td>
                    <td className="px-4 py-2.5">{row.sip10k}</td>
                    <td className="px-4 py-2.5 font-medium text-emerald-700">{row.sip25k}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Main Accordion Card 1: What is SIP */}
      <div className="fintech-card overflow-hidden bg-white border border-slate-200/90 rounded-2xl shadow-fintech transition-all">
        <button
          type="button"
          aria-expanded={openItems.whatIsSip}
          onClick={() => toggleItem('whatIsSip')}
          className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                What is a Systematic Investment Plan (SIP)?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                The smart, disciplined vehicle for building long-term generational wealth
              </p>
            </div>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
              openItems.whatIsSip ? 'transform rotate-180 text-emerald-600' : ''
            }`}
          />
        </button>

        <div
          className={`px-6 pb-6 pt-2 border-t border-slate-100 text-slate-600 text-sm leading-relaxed space-y-4 ${
            openItems.whatIsSip ? 'block' : 'hidden'
          }`}
        >
          <p>
            A <strong>Systematic Investment Plan (SIP)</strong> is an investment strategy where you invest a fixed sum of money at regular intervals (typically monthly) into a chosen mutual fund scheme. Instead of trying to time the equity markets, SIP allows you to accumulate wealth gradually with complete peace of mind.
          </p>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70">
            <p className="font-semibold text-slate-900 mb-1">
              💡 The Simplest Analogy: &quot;Buying Wealth on EMI&quot;
            </p>
            <p className="text-xs text-slate-600">
              Just as we buy gadgets, cars, or homes by paying monthly EMIs, an SIP functions like a <strong>wealth-accumulation EMI</strong>. Instead of paying interest to a bank, your money earns compounding interest and capital appreciation for your own future.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">Key Features &amp; Pillars of an SIP:</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-700">
              <li className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/60">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Small Starting Capital:</strong> Begin investing with as little as ₹500/month.</span>
              </li>
              <li className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/60">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Rupee Cost Averaging:</strong> Automatically purchase more fund units when prices drop and fewer units when prices rise.</span>
              </li>
              <li className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/60">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Compounding Returns:</strong> Reinvested earnings generate their own gains, creating an exponential growth curve.</span>
              </li>
              <li className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/60">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Complete Flexibility:</strong> Increase, pause, modify, or stop your SIP anytime without penalties.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Accordion Card 2: Rupee Cost Averaging (kept in DOM) */}
      <div className="fintech-card overflow-hidden bg-white border border-slate-200/90 rounded-2xl shadow-fintech transition-all">
        <button
          type="button"
          aria-expanded={openItems.rupeeCostAveraging}
          onClick={() => toggleItem('rupeeCostAveraging')}
          className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                How Rupee Cost Averaging Protects You
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Why market volatility becomes your best friend in an SIP
              </p>
            </div>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
              openItems.rupeeCostAveraging ? 'transform rotate-180 text-emerald-600' : ''
            }`}
          />
        </button>

        <div
          className={`px-6 pb-6 pt-2 border-t border-slate-100 text-slate-600 text-sm leading-relaxed space-y-3 ${
            openItems.rupeeCostAveraging ? 'block' : 'hidden'
          }`}
        >
          <p>
            Timing the stock market is nearly impossible, even for seasoned professionals. With Rupee Cost Averaging, when markets undergo a correction or dip, your fixed monthly allocation buys <strong>more fund units at lower NAVs (Net Asset Values)</strong>. When markets recover and reach all-time highs, the large quantity of accumulated units surges in value, bringing down your average acquisition cost per unit significantly.
          </p>
          <p className="text-xs text-slate-500 italic">
            *Hence, SIP investors welcome temporary market volatility rather than fearing it.
          </p>
        </div>
      </div>

      {/* Accordion Card 3: SIP vs Lumpsum (kept in DOM) */}
      <div className="fintech-card overflow-hidden bg-white border border-slate-200/90 rounded-2xl shadow-fintech transition-all">
        <button
          type="button"
          aria-expanded={openItems.sipVsLumpsum}
          onClick={() => toggleItem('sipVsLumpsum')}
          className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                SIP vs Lumpsum Investment: When to Choose What?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Comparing recurring monthly contributions against one-time bulk investments
              </p>
            </div>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
              openItems.sipVsLumpsum ? 'transform rotate-180 text-emerald-600' : ''
            }`}
          />
        </button>

        <div
          className={`px-6 pb-6 pt-2 border-t border-slate-100 text-slate-600 text-sm leading-relaxed space-y-3 ${
            openItems.sipVsLumpsum ? 'block' : 'hidden'
          }`}
        >
          <p>
            An <strong>SIP</strong> is ideal for salaried individuals and monthly income earners who want to build a regular investing habit without worrying about market entry timing.
          </p>
          <p>
            A <strong>Lumpsum</strong> investment is suitable when you have idle surplus cash (such as a bonus, inheritance, or sale of assets) and are comfortable entering the market either when valuations are attractive or via a Systematic Transfer Plan (STP).
          </p>
          <div className="pt-2">
            <a
              href="lumpsum.html"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 underline"
            >
              Try our dedicated Lumpsum Calculator <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Taxation, Expense Ratio & Direct vs Regular Plans */}
      <div className="fintech-card p-6 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Factors That Affect Your Real Mutual Fund Returns
            </h3>
            <p className="text-xs text-slate-500">
              Expense ratios, exit loads, inflation, and capital gains taxation
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600 leading-relaxed">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
            <h4 className="font-bold text-slate-900 text-sm">Expense Ratio (Direct vs Regular)</h4>
            <p>
              Mutual funds deduct an annual Total Expense Ratio (TER) from NAV. Direct plans typically charge 0.5%–1.0% less per year than Regular plans, which compounds into significantly higher long-term wealth.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
            <h4 className="font-bold text-slate-900 text-sm">Exit Load &amp; ELSS Lock-In</h4>
            <p>
              Most equity funds charge a ~1% exit load if redeemed within 12 months of unit allotment. Tax-saving ELSS mutual funds carry a mandatory 3-year lock-in period for each SIP installment.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
            <h4 className="font-bold text-slate-900 text-sm">Capital Gains &amp; Inflation</h4>
            <p>
              Each SIP installment has its own holding period for STCG vs LTCG tax. Always compare nominal returns against ~6% annual inflation to estimate real purchasing power.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions (synced with FAQPage JSON-LD) */}
      <div className="fintech-card p-6 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <h3 className="text-lg font-bold text-slate-900">
            Mutual Fund &amp; SIP Calculator FAQs
          </h3>
        </div>

        <div className="space-y-2.5">
          {sipFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full px-4 py-3.5 text-left font-semibold text-slate-900 flex items-center justify-between hover:bg-slate-50 transition-colors text-sm gap-3"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                <div
                  className={`px-4 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                >
                  <p>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explore Other Calculators Banner */}
      <div className="fintech-card p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl shadow-fintech border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white">Explore All Financial Calculators</h3>
          <p className="text-xs text-slate-300 mt-1">
            Simulate Step-Up SIPs, calculate the cost of delaying your SIP, plan retirement corpus, or check loan EMIs.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="stepup.html"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Step-Up SIP
          </a>
          <a
            href="delay.html"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            SIP Delay Cost
          </a>
          <a
            href="wealth.html"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Wealth Planner
          </a>
          <a
            href="lumpsum.html"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Lumpsum
          </a>
          <a
            href="emi.html"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Loan EMI
          </a>
          <a
            href="hv.html"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Life Insurance
          </a>
        </div>
      </div>
    </section>
  );
}
