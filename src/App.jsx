import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PwaInstallPrompt from './components/PwaInstallPrompt';
import SipCalculator from './components/calculators/SipCalculator';
import StepUpCalculator from './components/calculators/StepUpCalculator';
import SipDelayCalculator from './components/calculators/SipDelayCalculator';
import WealthCalculator from './components/calculators/WealthCalculator';
import LumpsumCalculator from './components/calculators/LumpsumCalculator';
import EmiCalculator from './components/calculators/EmiCalculator';
import InsuranceCalculator from './components/calculators/InsuranceCalculator';
import { usePwa } from './hooks/usePwa';
import { Analytics } from '@vercel/analytics/react';
import { SEO_CONFIG } from './seo/seoConfig';

const getInitialTab = (fallbackTab = 'sip') => {
  if (typeof window === 'undefined') return fallbackTab;

  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = window.location.search.toLowerCase();

  if (path.includes('stepup') || hash.includes('stepup') || search.includes('tab=stepup')) return 'stepup';
  if (path.includes('delay') || hash.includes('delay') || search.includes('tab=delay')) return 'delay';
  if (path.includes('wealth') || hash.includes('wealth') || search.includes('tab=wealth')) return 'wealth';
  if (path.includes('lumpsum') || hash.includes('lumpsum') || search.includes('tab=lumpsum')) return 'lumpsum';
  if (path.includes('emi') || hash.includes('emi') || search.includes('tab=emi')) return 'emi';
  if (path.includes('hv') || hash.includes('insurance') || search.includes('tab=insurance')) return 'insurance';
  return fallbackTab;
};

export default function App({ initialTab }) {
  const [activeTab, setActiveTab] = useState(() => initialTab || getInitialTab('sip'));
  const pwaState = usePwa();

  // Sync with browser back/forward history navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getInitialTab('sip'));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep document title, meta description, and canonical synced on client tab switches
  useEffect(() => {
    const meta = SEO_CONFIG[activeTab] || SEO_CONFIG.sip;
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);

    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) ogUrlEl.setAttribute('content', meta.canonical);
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} pwaState={pwaState} />

      {/* Dynamic Calculator Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'sip' && <SipCalculator />}
        {activeTab === 'stepup' && <StepUpCalculator />}
        {activeTab === 'delay' && <SipDelayCalculator />}
        {activeTab === 'wealth' && <WealthCalculator />}
        {activeTab === 'lumpsum' && <LumpsumCalculator />}
        {activeTab === 'emi' && <EmiCalculator />}
        {activeTab === 'insurance' && <InsuranceCalculator />}
      </main>

      {/* Floating PWA install prompt & offline indicators */}
      <PwaInstallPrompt pwaState={pwaState} />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Vercel Web Analytics Observability */}
      {typeof window !== 'undefined' && <Analytics />}
    </div>
  );
}
