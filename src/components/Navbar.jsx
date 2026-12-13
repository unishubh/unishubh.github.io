import React, { useState, useRef, useEffect } from 'react';
import {
  TrendingUp,
  Menu,
  X,
  Calculator,
  ShieldCheck,
  DollarSign,
  Clock,
  Layers,
  Download,
  Sparkles,
  ChevronDown,
  Wallet,
  Scale,
  Bookmark,
  Activity,
} from 'lucide-react';
import { trackEvent } from '../utils/formatters';

export default function Navbar({
  activeTab,
  setActiveTab,
  pwaState,
  savedCount = 0,
  onOpenSaved,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);

  const {
    isInstallable = false,
    isInstalled = false,
    isIOS = false,
    promptInstall,
    setShowIOSModal,
  } = pwaState || {};

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInstallClick = () => {
    if (isIOS && setShowIOSModal) {
      setShowIOSModal(true);
    } else if (promptInstall) {
      promptInstall();
    }
  };

  const primaryNavItems = [
    { id: 'sip', name: 'SIP', href: './', icon: TrendingUp },
    { id: 'stepup', name: 'Step-Up', href: 'stepup.html', icon: Sparkles },
    { id: 'lumpsum', name: 'Lumpsum', href: 'lumpsum.html', icon: Layers },
    { id: 'swp', name: 'SWP', href: 'swp.html', icon: Wallet },
    { id: 'wealth', name: 'Wealth Goal', href: 'wealth.html', icon: DollarSign },
    { id: 'elss', name: 'ELSS Tax', href: 'elss.html', icon: ShieldCheck },
  ];

  const moreNavItems = [
    { id: 'xirr', name: 'XIRR / CAGR Return', href: 'xirr.html', icon: TrendingUp },
    { id: 'compare', name: 'SIP vs FD vs PPF', href: 'compare.html', icon: Scale },
    { id: 'delay', name: 'SIP Delay Cost', href: 'delay.html', icon: Clock },
    { id: 'quiz', name: 'Portfolio Health Quiz', href: 'quiz.html', icon: Activity },
    { id: 'emi', name: 'Loan EMI Calculator', href: 'emi.html', icon: Calculator },
    { id: 'insurance', name: 'Term Cover (HLV)', href: 'hv.html', icon: ShieldCheck },
  ];

  const allNavItems = [...primaryNavItems, ...moreNavItems];
  const isMoreActive = moreNavItems.some((item) => item.id === activeTab);

  const handleTabClick = (e, item) => {
    e.preventDefault();
    setActiveTab(item.id);
    if (window.history.pushState) {
      window.history.pushState(null, '', item.href);
    }
    trackEvent('calculator_tab_switch', { tab: item.id });
    setMobileMenuOpen(false);
    setMoreOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center shrink-0">
            <a
              href="./"
              onClick={(e) => handleTabClick(e, primaryNavItems[0])}
              className="flex items-center space-x-2.5 group cursor-pointer"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-slate-900 to-slate-700 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="font-bold text-base sm:text-lg text-slate-900 tracking-tight flex items-center gap-1">
                  MutualFund <span className="text-emerald-600 font-semibold">Calculators</span>
                </span>
                <span className="block text-[10px] uppercase tracking-wider font-semibold text-slate-600">
                  Smart Financial Planning
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-0.5" aria-label="Primary Calculators">
            {primaryNavItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleTabClick(e, item)}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-150 ${
                    isActive
                      ? 'text-emerald-700 bg-emerald-50/80 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-emerald-600 rounded-full" />
                  )}
                </a>
              );
            })}

            {/* More Tools Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen(!moreOpen)}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-150 inline-flex items-center gap-1 cursor-pointer ${
                  isMoreActive
                    ? 'text-emerald-700 bg-emerald-50/80 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                <span>More Tools</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-fadeIn">
                  {moreNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={(e) => handleTabClick(e, item)}
                        className={`flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                        <span>{item.name}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions: Saved Plans + PWA Install */}
          <div className="hidden md:flex items-center space-x-2">
            {onOpenSaved && (
              <button
                type="button"
                onClick={onOpenSaved}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
                title="Compare saved scenarios"
              >
                <Bookmark className="w-3.5 h-3.5 text-emerald-600" />
                <span>Saved</span>
                {savedCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-600 text-white font-bold tabular-nums">
                    {savedCount}
                  </span>
                )}
              </button>
            )}

            {!isInstalled && isInstallable && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors cursor-pointer"
                title="Install app to your home screen or desktop"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install App</span>
              </button>
            )}
          </div>

          {/* Mobile menu & saved button */}
          <div className="flex lg:hidden items-center gap-1.5">
            {onOpenSaved && savedCount > 0 && (
              <button
                type="button"
                onClick={onOpenSaved}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800"
                aria-label="Open saved scenarios"
              >
                <Bookmark className="w-3.5 h-3.5 text-emerald-600" />
                <span>{savedCount}</span>
              </button>
            )}

            {!isInstalled && isInstallable && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white shadow-sm"
                aria-label="Install App"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install</span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-4 space-y-1 max-h-[80vh] overflow-y-auto animate-fadeIn">
          {allNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleTabClick(e, item)}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span>{item.name}</span>
                {isActive && (
                  <span className="ml-auto text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-medium">
                    Active
                  </span>
                )}
              </a>
            );
          })}

          {onOpenSaved && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSaved();
              }}
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Bookmark className="w-4 h-4 text-emerald-600" />
              <span>Saved Plans ({savedCount})</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
