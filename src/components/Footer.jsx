import React from 'react';
import { TrendingUp, AlertCircle } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  const currentYear = new Date().getFullYear();

  const handleLink = (e, tabId, href) => {
    if (setActiveTab) {
      e.preventDefault();
      setActiveTab(tabId);
      if (window.history.pushState) {
        window.history.pushState(null, '', href);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const mutualFundLinks = [
    { id: 'sip', label: 'Mutual Fund & SIP Calculator', href: './' },
    { id: 'stepup', label: 'SIP Step-Up Calculator', href: 'stepup.html' },
    { id: 'lumpsum', label: 'Lump Sum Calculator', href: 'lumpsum.html' },
    { id: 'swp', label: 'SWP Withdrawal Calculator', href: 'swp.html' },
    { id: 'wealth', label: 'Wealth Goal Planner', href: 'wealth.html' },
    { id: 'delay', label: 'SIP Delay Calculator', href: 'delay.html' },
  ];

  const planningLinks = [
    { id: 'elss', label: 'ELSS 80C Tax Saver', href: 'elss.html' },
    { id: 'xirr', label: 'XIRR & CAGR Calculator', href: 'xirr.html' },
    { id: 'compare', label: 'SIP vs FD vs PPF', href: 'compare.html' },
    { id: 'quiz', label: 'Portfolio Health Quiz', href: 'quiz.html' },
    { id: 'emi', label: 'Loan EMI Calculator', href: 'emi.html' },
    { id: 'insurance', label: 'Term Insurance (HLV)', href: 'hv.html' },
  ];

  const infoLinks = [
    { id: 'about', label: 'About Us & Methodology', href: 'aboutus.html' },
    { id: 'contact', label: 'Contact Us', href: 'contactus.html' },
    { id: 'disclaimer', label: 'Disclaimer', href: 'disclaimer-page.html' },
    { id: 'terms', label: 'Terms & Conditions', href: 'terms-and-conditions.html' },
    { id: 'privacy', label: 'Privacy Policy', href: 'privacy-policy.html' },
  ];

  return (
    <footer className="no-print mt-16 bg-white border-t border-slate-200/80 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="font-bold text-base text-slate-900">
                MutualFund <span className="text-emerald-600">Calculators</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Empowering retail investors with transparent, offline-ready mutual fund SIP, SWP, ELSS, XIRR, goal planning, and EMI calculators.
            </p>
          </div>

          {/* Mutual Fund Calculators */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Mutual Fund Calculators
            </h4>
            <ul className="space-y-2 text-xs">
              {mutualFundLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.id, item.href)}
                    className="hover:text-emerald-600 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tax, Returns & Planning */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Tax, Returns &amp; Planning
            </h4>
            <ul className="space-y-2 text-xs">
              {planningLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.id, item.href)}
                    className="hover:text-emerald-600 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Institutional */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              About &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs">
              {infoLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.id, item.href)}
                    className="hover:text-slate-900 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Financial Regulatory Disclaimer */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <div className="flex items-start gap-2 text-[11px] text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
            <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. These calculators are designed solely for illustrative and educational estimations and do not constitute personalized financial advice. Past performance does not guarantee future results.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 pt-2">
            <span>© {currentYear} MutualFund Calculators (Niveshala / Prosperity Junction). All rights reserved.</span>
            <span className="text-[11px] mt-1 sm:mt-0">Instant Offline PWA · Zero Signup Required</span>
          </div>

          <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
            Powered by{' '}
            <a
              href="https://www.smartscribs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-700 hover:text-emerald-800 underline"
            >
              smartscribs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
