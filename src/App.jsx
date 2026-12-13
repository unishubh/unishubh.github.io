import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PwaInstallPrompt from './components/PwaInstallPrompt';
import SavedScenariosModal from './components/SavedScenariosModal';
import SipCalculator from './components/calculators/SipCalculator';
import StepUpCalculator from './components/calculators/StepUpCalculator';
import SipDelayCalculator from './components/calculators/SipDelayCalculator';
import WealthCalculator from './components/calculators/WealthCalculator';
import LumpsumCalculator from './components/calculators/LumpsumCalculator';
import EmiCalculator from './components/calculators/EmiCalculator';
import InsuranceCalculator from './components/calculators/InsuranceCalculator';
import SwpCalculator from './components/calculators/SwpCalculator';
import ElssCalculator from './components/calculators/ElssCalculator';
import XirrCalculator from './components/calculators/XirrCalculator';
import CompareCalculator from './components/calculators/CompareCalculator';
import PortfolioQuiz from './components/calculators/PortfolioQuiz';
import {
  AboutPage,
  ContactPage,
  PrivacyPage,
  TermsPage,
  DisclaimerPage,
} from './components/InfoPages';
import { usePwa } from './hooks/usePwa';
import { Analytics } from '@vercel/analytics/react';
import { SEO_CONFIG } from './seo/seoConfig';
import { getSavedScenarios, SCENARIOS_EVENT } from './utils/scenarioStorage';

const getInitialTab = (fallbackTab = 'sip') => {
  if (typeof window === 'undefined') return fallbackTab;

  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = new URLSearchParams(window.location.search);
  const queryTab = (search.get('tab') || '').toLowerCase();

  const check = (key) => path.includes(key) || hash.includes(key) || queryTab === key;

  if (check('stepup')) return 'stepup';
  if (check('delay')) return 'delay';
  if (check('wealth')) return 'wealth';
  if (check('lumpsum')) return 'lumpsum';
  if (check('swp')) return 'swp';
  if (check('elss')) return 'elss';
  if (check('xirr')) return 'xirr';
  if (check('compare')) return 'compare';
  if (check('quiz')) return 'quiz';
  if (check('emi')) return 'emi';
  if (path.includes('hv') || check('insurance')) return 'insurance';
  if (path.includes('aboutus') || check('about')) return 'about';
  if (path.includes('contactus') || check('contact')) return 'contact';
  if (path.includes('privacy-policy') || check('privacy')) return 'privacy';
  if (path.includes('terms-and-conditions') || check('terms')) return 'terms';
  if (path.includes('disclaimer-page') || check('disclaimer')) return 'disclaimer';
  return fallbackTab;
};

export default function App({ initialTab }) {
  const [activeTab, setActiveTab] = useState(() => initialTab || getInitialTab('sip'));
  const [savedScenarios, setSavedScenarios] = useState(() => getSavedScenarios());
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [sipRemountKey, setSipRemountKey] = useState(0);
  const pwaState = usePwa();

  // Sync with browser back/forward history navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getInitialTab('sip'));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Listen for saved scenario updates
  useEffect(() => {
    const refresh = () => setSavedScenarios(getSavedScenarios());
    window.addEventListener(SCENARIOS_EVENT, refresh);
    return () => window.removeEventListener(SCENARIOS_EVENT, refresh);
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

  const handleLoadScenario = (scenario) => {
    if (!scenario) return;
    if (scenario.url && window.history.pushState) {
      try {
        const parsed = new URL(scenario.url);
        window.history.pushState(null, '', parsed.pathname + parsed.search);
      } catch {
        // fallback
      }
    }
    setActiveTab(scenario.tabId || 'sip');
    setSipRemountKey((k) => k + 1);
  };

  const handleLaunchSipFromQuiz = ({ sip, yrs, r }) => {
    if (window.history.pushState) {
      window.history.pushState(null, '', `./?tab=sip&sip=${sip}&yrs=${yrs}&r=${r}`);
    }
    setActiveTab('sip');
    setSipRemountKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSaved = () => setIsSavedOpen(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pwaState={pwaState}
        savedCount={savedScenarios.length}
        onOpenSaved={openSaved}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'sip' && <SipCalculator key={`sip-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'stepup' && <StepUpCalculator key={`stepup-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'delay' && <SipDelayCalculator key={`delay-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'wealth' && <WealthCalculator key={`wealth-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'lumpsum' && <LumpsumCalculator key={`lumpsum-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'swp' && <SwpCalculator key={`swp-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'elss' && <ElssCalculator key={`elss-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'xirr' && <XirrCalculator key={`xirr-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'compare' && <CompareCalculator key={`compare-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'quiz' && <PortfolioQuiz onLaunchSip={handleLaunchSipFromQuiz} />}
        {activeTab === 'emi' && <EmiCalculator key={`emi-${sipRemountKey}`} onOpenSaved={openSaved} />}
        {activeTab === 'insurance' && <InsuranceCalculator key={`ins-${sipRemountKey}`} onOpenSaved={openSaved} />}

        {activeTab === 'about' && <AboutPage />}
        {activeTab === 'contact' && <ContactPage />}
        {activeTab === 'privacy' && <PrivacyPage />}
        {activeTab === 'terms' && <TermsPage />}
        {activeTab === 'disclaimer' && <DisclaimerPage />}
      </main>

      <PwaInstallPrompt pwaState={pwaState} />

      <SavedScenariosModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        scenarios={savedScenarios}
        onLoadScenario={handleLoadScenario}
      />

      <Footer setActiveTab={setActiveTab} />

      {typeof window !== 'undefined' && <Analytics />}
    </div>
  );
}
