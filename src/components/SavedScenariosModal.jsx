import React, { useEffect } from 'react';
import { X, Trash2, ExternalLink, Layers, ArrowRight } from 'lucide-react';
import { deleteScenario, clearScenarios } from '../utils/scenarioStorage';

export default function SavedScenariosModal({ isOpen, onClose, scenarios, onLoadScenario }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-scenarios-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 id="saved-scenarios-title" className="text-base sm:text-lg font-bold text-slate-900">
                Saved Scenarios &amp; Side-by-Side Comparison
              </h2>
              <p className="text-xs text-slate-500">Stored privately on your device (up to 6 plans)</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {scenarios.length > 0 && (
              <button
                type="button"
                onClick={() => clearScenarios()}
                className="text-xs font-semibold text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close saved scenarios"
              className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {scenarios.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">No saved scenarios yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Click <strong>Save Plan</strong> beneath any calculator result to compare Flat SIP vs Step-Up SIP or different horizons side by side.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
              >
                <span>Back to Calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                    <th className="px-4 py-3">Plan / Date</th>
                    <th className="px-4 py-3">Inputs</th>
                    <th className="px-4 py-3">Invested / Principal</th>
                    <th className="px-4 py-3 text-emerald-700">Projected Result</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {scenarios.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <span className="font-bold text-slate-900 block">{item.calculatorName}</span>
                        <span className="text-[11px] text-slate-500">{item.createdAt}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{item.inputsSummary}</td>
                      <td className="px-4 py-3 font-medium text-slate-800 tabular-nums">{item.investedText}</td>
                      <td className="px-4 py-3 font-bold text-emerald-700 tabular-nums">{item.resultText}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onLoadScenario(item);
                              onClose();
                            }}
                            title="Load this scenario"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                          >
                            <span>Load</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteScenario(item.id)}
                            aria-label="Delete saved scenario"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
