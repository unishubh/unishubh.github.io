import React, { useState } from 'react';
import {
  Share2,
  Check,
  Printer,
  BookmarkPlus,
  MessageCircle,
} from 'lucide-react';
import { buildShareUrl, trackEvent } from '../utils/formatters';
import { saveScenario } from '../utils/scenarioStorage';

export default function ShareResultBar({
  tabId,
  calculatorName,
  queryParams = {},
  whatsappText,
  scenarioData,
  onOpenSaved,
}) {
  const [saved, setSaved] = useState(false);

  const shareUrl = buildShareUrl(tabId, queryParams);

  const handleWhatsApp = () => {
    const text = `${whatsappText}\n\nSimulate here: ${shareUrl}`;
    trackEvent('share_clicked', { method: 'whatsapp', calculator: calculatorName });
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handlePrint = () => {
    trackEvent('pdf_print_clicked', { calculator: calculatorName });
    window.print();
  };

  const handleSave = () => {
    if (!scenarioData) return;
    saveScenario({
      tabId,
      calculatorName,
      url: shareUrl,
      ...scenarioData,
    });
    setSaved(true);
    trackEvent('scenario_saved', { calculator: calculatorName });
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="no-print fintech-card p-3.5 sm:p-4 bg-white border border-slate-200/90 rounded-2xl shadow-fintech-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <Share2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Share &amp; Export</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleWhatsApp}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/70 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>PDF / Print</span>
          </button>

          {scenarioData && (
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors cursor-pointer"
            >
              {saved ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5 text-emerald-400" />}
              <span>{saved ? 'Saved!' : 'Save'}</span>
            </button>
          )}

          {saved && onOpenSaved && (
            <button
              type="button"
              onClick={onOpenSaved}
              className="text-xs font-semibold text-emerald-700 underline px-1 cursor-pointer"
            >
              Compare
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
