import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Loader2, ShieldCheck, Sparkles, ArrowRight, Printer, WifiOff } from 'lucide-react';
import { submitLeadToGoogleSheet } from '../services/leadService';
import { trackEvent } from '../utils/formatters';

function normalizeIndianPhone(raw) {
  let digits = String(raw || '').replace(/[^0-9]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export default function LeadCaptureModal({
  isOpen,
  onClose,
  calculatorType = 'SIP Calculator',
  investmentOrLoanAmount = '',
  tenure = '',
  rate = '',
  projectedResult = '',
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitMode, setSubmitMode] = useState('live');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSubmitted(false);
        setError('');
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name');
      return;
    }
    const cleanPhone = normalizeIndianPhone(phone);
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile / WhatsApp number');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);

    const res = await submitLeadToGoogleSheet({
      name: name.trim(),
      phone: cleanPhone,
      email: email.trim(),
      calculatorType,
      investmentOrLoanAmount,
      tenure,
      rate,
      projectedResult,
    });

    trackEvent('lead_submitted', {
      calculator: calculatorType,
      mode: res.mode,
    });

    setPhone(cleanPhone);
    setSubmitMode(res.mode || 'live');
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          type="button"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Personalized Wealth Blueprint</span>
              </div>
              <h3 id="lead-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Get Your Custom Financial Plan
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Save your year-by-year compounding roadmap and receive portfolio structuring notes tailored to these figures.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 text-xs text-slate-600 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <span>Calculated Profile</span>
                <span className="text-emerald-700">{calculatorType}</span>
              </div>
              <div className="font-medium text-slate-800 flex flex-wrap gap-x-3 gap-y-0.5 pt-0.5 tabular-nums">
                {investmentOrLoanAmount && <span><strong>Amount:</strong> {investmentOrLoanAmount}</span>}
                {tenure && <span><strong>Tenure:</strong> {tenure}</span>}
                {projectedResult && <span><strong>Outcome:</strong> {projectedResult}</span>}
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label htmlFor="lead-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
                />
              </div>

              <div>
                <label htmlFor="lead-phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  WhatsApp / Mobile Number
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-slate-500 text-sm font-semibold">+91</span>
                  <input
                    id="lead-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    placeholder="98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(normalizeIndianPhone(e.target.value))}
                    className="w-full pl-12 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium tracking-wide tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lead-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  id="lead-email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Preparing Blueprint...</span>
                  </>
                ) : (
                  <>
                    <span>Send Me the Blueprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Free &amp; confidential. Educational planning—zero spam.</span>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center space-y-5 animate-fadeIn">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto shadow-inner ${submitMode === 'queued' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
              {submitMode === 'queued' ? <WifiOff className="w-7 h-7" /> : <CheckCircle2 className="w-8 h-8" />}
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {submitMode === 'queued' ? 'Saved Offline — Will Sync!' : 'Request Received!'}
              </h3>
              <p className="text-sm text-slate-600 max-w-xs mx-auto leading-relaxed">
                {submitMode === 'queued'
                  ? `Thank you, ${name}. Your ${calculatorType} request is queued safely on your device and will auto-send as soon as your connection returns.`
                  : `Thank you, ${name}. Your ${calculatorType} summary has been recorded and our team will reach out with your personalized blueprint.`}
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600">
              Details recorded for <strong>+91 {phone}</strong> &amp; <strong>{email}</strong>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  setTimeout(() => window.print(), 150);
                }}
                className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-sm bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / PDF Now</span>
              </button>
              <button
                onClick={handleClose}
                type="button"
                className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-sm bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
