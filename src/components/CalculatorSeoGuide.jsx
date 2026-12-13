import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { SEO_CONFIG, CALCULATOR_ROUTES } from '../seo/seoConfig';

export default function CalculatorSeoGuide({ tabId, showFaqs = true }) {
  const [openIndex, setOpenIndex] = useState(0);
  const seo = SEO_CONFIG[tabId];

  if (!seo) return null;

  const faqs = seo.faqs || [];

  return (
    <section className="mt-10 space-y-6" aria-label={`${seo.navLabel} FAQs and Calculators`}>
      {/* Frequently Asked Questions (kept in DOM for search crawlers) */}
      {showFaqs && faqs.length > 0 && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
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
                    className="w-full px-4 py-3.5 text-left font-semibold text-slate-900 flex items-center justify-between hover:bg-slate-50 transition-colors text-sm gap-3 cursor-pointer"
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

      {/* Compact Cross-linking Banner */}
      <div className="no-print p-5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-white">Explore All Financial Calculators</h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Switch between SIP, Step-Up, SWP, ELSS, XIRR, Goal Planner, and Loan EMI tools.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CALCULATOR_ROUTES.filter((route) => route.id !== tabId).map((route) => (
            <a
              key={route.id}
              href={route.href}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              {route.navLabel}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
