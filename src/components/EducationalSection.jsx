import React, { useState } from 'react';
import {
  ChevronDown,
  HelpCircle,
  CheckCircle2,
  TrendingUp,
  ShieldAlert,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { SEO_CONFIG } from '../seo/seoConfig';

export default function EducationalSection() {
  const [openItems, setOpenItems] = useState({
    whatIsSip: true,
    rupeeCostAveraging: false,
    sipVsLumpsum: false,
  });
  const [openFaqIdx, setOpenFaqIdx] = useState(-1);

  const toggleItem = (key) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sipFaqs = SEO_CONFIG.sip.faqs || [];

  return (
    <section className="mt-10 space-y-5" aria-label="Mutual Fund SIP Education and FAQs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-600" />
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Mutual Fund Education &amp; FAQs
          </h2>
        </div>
        <span className="text-xs font-semibold text-slate-600">Investor Guide</span>
      </div>

      {/* Card 1: What is SIP */}
      <div className="fintech-card overflow-hidden bg-white border border-slate-200/90 rounded-2xl shadow-fintech transition-all">
        <button
          type="button"
          aria-expanded={openItems.whatIsSip}
          onClick={() => toggleItem('whatIsSip')}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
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
                Disciplined monthly investing for long-term wealth creation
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
          className={`px-6 pb-5 pt-2 border-t border-slate-100 text-slate-600 text-sm leading-relaxed space-y-3 ${
            openItems.whatIsSip ? 'block' : 'hidden'
          }`}
        >
          <p>
            A <strong>Systematic Investment Plan (SIP)</strong> lets you invest a fixed amount regularly (typically monthly) into a mutual fund scheme instead of trying to time the market.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Start Small:</strong> Begin investing with as little as ₹500/month.</span>
            </li>
            <li className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Rupee Cost Averaging:</strong> Buy more units when markets dip and fewer at peaks.</span>
            </li>
            <li className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Compounding Growth:</strong> Reinvested returns generate exponential gains over time.</span>
            </li>
            <li className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Full Flexibility:</strong> Increase, pause, or stop your SIP anytime without penalties.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Card 2: Rupee Cost Averaging (kept in DOM) */}
      <div className="fintech-card overflow-hidden bg-white border border-slate-200/90 rounded-2xl shadow-fintech transition-all">
        <button
          type="button"
          aria-expanded={openItems.rupeeCostAveraging}
          onClick={() => toggleItem('rupeeCostAveraging')}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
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
                Why market volatility works in favor of regular SIP investors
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
          className={`px-6 pb-5 pt-2 border-t border-slate-100 text-slate-600 text-sm leading-relaxed space-y-2 ${
            openItems.rupeeCostAveraging ? 'block' : 'hidden'
          }`}
        >
          <p>
            When equity markets dip, your fixed monthly SIP buys <strong>more fund units at lower NAVs</strong>. When markets recover, those extra accumulated units amplify overall portfolio value and lower your average cost per unit.
          </p>
        </div>
      </div>

      {/* Card 3: SIP vs Lumpsum (kept in DOM) */}
      <div className="fintech-card overflow-hidden bg-white border border-slate-200/90 rounded-2xl shadow-fintech transition-all">
        <button
          type="button"
          aria-expanded={openItems.sipVsLumpsum}
          onClick={() => toggleItem('sipVsLumpsum')}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                SIP vs Lumpsum: When to Choose What?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Matching monthly income cash flows vs one-time surplus capital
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
          className={`px-6 pb-5 pt-2 border-t border-slate-100 text-slate-600 text-sm leading-relaxed space-y-2 ${
            openItems.sipVsLumpsum ? 'block' : 'hidden'
          }`}
        >
          <p>
            An <strong>SIP</strong> fits salaried earners building wealth monthly. A <strong>Lumpsum</strong> investment fits idle surplus (like bonuses or asset proceeds), optionally staggered via a Systematic Transfer Plan (STP).
          </p>
          <a
            href="lumpsum.html"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 underline"
          >
            Try our Lumpsum Calculator <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Frequently Asked Questions (compact, synced with FAQPage JSON-LD) */}
      <div className="fintech-card p-5 sm:p-6 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-2">
          {sipFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full px-4 py-3 text-left font-semibold text-slate-900 flex items-center justify-between hover:bg-slate-50 transition-colors text-xs sm:text-sm gap-3 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                <div
                  className={`px-4 pb-3.5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 ${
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
      <div className="no-print fintech-card p-5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl shadow-fintech border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-white">Explore All Financial Calculators</h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Step-Up SIP, SWP retirement income, ELSS tax saver, XIRR, Goal Planner, and EMI tools.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <a href="stepup.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            Step-Up SIP
          </a>
          <a href="swp.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            SWP Withdrawal
          </a>
          <a href="elss.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            ELSS 80C Tax
          </a>
          <a href="xirr.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            XIRR / CAGR
          </a>
          <a href="compare.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            SIP vs FD vs PPF
          </a>
          <a href="quiz.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            Portfolio Quiz
          </a>
          <a href="delay.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            SIP Delay Cost
          </a>
          <a href="wealth.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            Wealth Planner
          </a>
          <a href="lumpsum.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            Lumpsum
          </a>
          <a href="emi.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            Loan EMI
          </a>
          <a href="hv.html" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
            Life Insurance
          </a>
        </div>
      </div>
    </section>
  );
}
