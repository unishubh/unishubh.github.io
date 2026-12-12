import React, { useState } from 'react';
import { BookOpen, Calculator, ChevronDown, HelpCircle } from 'lucide-react';
import { SEO_CONFIG, SEO_ROUTES } from '../seo/seoConfig';
import { CALCULATOR_GUIDES } from '../seo/calculatorGuides';

export default function CalculatorSeoGuide({ tabId, showFaqs = true }) {
  const [openIndex, setOpenIndex] = useState(0);
  const seo = SEO_CONFIG[tabId];
  const guide = CALCULATOR_GUIDES[tabId];

  if (!seo || !guide) return null;

  const faqs = seo.faqs || [];

  return (
    <section className="mt-10 space-y-6" aria-label={`${seo.navLabel} Guide and FAQs`}>
      {/* Formula & Overview */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-emerald-600 shrink-0" />
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">{guide.heading}</h2>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{guide.intro}</p>

        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Calculator className="w-4 h-4" />
            <span>{guide.formulaLabel}</span>
          </div>
          <p className="font-mono text-sm sm:text-base font-semibold text-slate-900 break-words">
            {guide.formula}
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">{guide.formulaNote}</p>
        </div>

        {/* Comparison / Reference Table */}
        <div className="space-y-2.5 pt-1">
          <h3 className="text-sm font-bold text-slate-900">{guide.tableTitle}</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                  {guide.columns.map((col) => (
                    <th key={col} className="px-4 py-2.5 whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {guide.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-2.5 whitespace-nowrap ${
                          cIdx === 0 ? 'font-semibold text-slate-900' : ''
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions (kept in DOM for search crawlers) */}
      {showFaqs && faqs.length > 0 && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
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
      )}

      {/* Cross-linking Banner */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white">Explore All Mutual Fund &amp; Financial Calculators</h3>
          <p className="text-xs text-slate-300 mt-1">
            Compare SIP returns, annual Step-Up growth, lumpsum compounding, goal targets, and loan EMIs.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {SEO_ROUTES.filter((route) => route.id !== tabId).map((route) => (
            <a
              key={route.id}
              href={route.href}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              {route.navLabel}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
