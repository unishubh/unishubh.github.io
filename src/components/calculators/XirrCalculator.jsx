import React, { useState, useMemo } from 'react';
import { TrendingUp, Plus, Trash2, RefreshCw, Calculator } from 'lucide-react';
import SliderField from '../SliderField';
import ShareResultBar from '../ShareResultBar';
import LeadCaptureModal from '../LeadCaptureModal';
import LeadCtaBanner from '../LeadCtaBanner';
import CalculatorSeoGuide from '../CalculatorSeoGuide';
import { formatCompactINR, formatINR, readQueryNumber } from '../../utils/formatters';

function solveXirr(cashflows) {
  if (!cashflows || cashflows.length < 2) return null;
  const parsed = cashflows
    .map((cf) => ({ date: new Date(cf.date).getTime(), amount: Number(cf.amount) }))
    .filter((cf) => Number.isFinite(cf.date) && Number.isFinite(cf.amount) && cf.amount !== 0)
    .sort((a, b) => a.date - b.date);

  if (parsed.length < 2) return null;
  const hasNeg = parsed.some((p) => p.amount < 0);
  const hasPos = parsed.some((p) => p.amount > 0);
  if (!hasNeg || !hasPos) return null;

  const t0 = parsed[0].date;
  const yearsArr = parsed.map((p) => (p.date - t0) / (365 * 24 * 60 * 60 * 1000));

  let rate = 0.12;
  for (let iter = 0; iter < 80; iter++) {
    let f = 0;
    let df = 0;
    for (let i = 0; i < parsed.length; i++) {
      const t = yearsArr[i];
      const base = 1 + rate;
      if (base <= 0) break;
      f += parsed[i].amount / Math.pow(base, t);
      df -= (t * parsed[i].amount) / Math.pow(base, t + 1);
    }
    if (Math.abs(f) < 1e-6) return rate * 100;
    if (Math.abs(df) < 1e-9) break;
    const next = rate - f / df;
    if (!Number.isFinite(next) || next <= -0.99 || next > 10) break;
    rate = next;
  }
  return Number.isFinite(rate) ? rate * 100 : null;
}

const DEFAULT_CASHFLOWS = [
  { id: '1', date: '2024-01-10', amount: -50000 },
  { id: '2', date: '2024-07-10', amount: -50000 },
  { id: '3', date: '2025-03-10', amount: -50000 },
  { id: '4', date: '2026-12-10', amount: 192000 },
];

export default function XirrCalculator({ onOpenSaved }) {
  const [mode, setMode] = useState('cagr'); // 'cagr' | 'xirr'
  const [initialVal, setInitialVal] = useState(() => readQueryNumber('iv', 100000, 1000, 100000000));
  const [finalVal, setFinalVal] = useState(() => readQueryNumber('fv', 210000, 1000, 500000000));
  const [years, setYears] = useState(() => readQueryNumber('yrs', 5, 1, 40));
  const [cashflows, setCashflows] = useState(DEFAULT_CASHFLOWS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const cagrStats = useMemo(() => {
    const iv = Math.max(1, Number(initialVal) || 1);
    const fv = Math.max(0, Number(finalVal) || 0);
    const t = Math.max(0.1, Number(years) || 1);
    const cagr = (Math.pow(fv / iv, 1 / t) - 1) * 100;
    const absGain = fv - iv;
    const absPct = (absGain / iv) * 100;
    return {
      cagr: Number.isFinite(cagr) ? cagr : 0,
      absGain,
      absPct: Number.isFinite(absPct) ? absPct : 0,
    };
  }, [initialVal, finalVal, years]);

  const xirrStats = useMemo(() => {
    const invested = cashflows
      .filter((c) => Number(c.amount) < 0)
      .reduce((sum, c) => sum + Math.abs(Number(c.amount) || 0), 0);
    const returned = cashflows
      .filter((c) => Number(c.amount) > 0)
      .reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
    const xirr = solveXirr(cashflows);
    return { invested, returned, gain: returned - invested, xirr };
  }, [cashflows]);

  const addRow = () => {
    setCashflows((prev) => [
      ...prev,
      { id: String(Date.now()), date: '2026-06-01', amount: -10000 },
    ]);
  };

  const updateRow = (id, field, val) => {
    setCashflows((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: val } : row)));
  };

  const removeRow = (id) => {
    setCashflows((prev) => (prev.length > 2 ? prev.filter((r) => r.id !== id) : prev));
  };

  const headlinePct = mode === 'cagr' ? cagrStats.cagr : xirrStats.xirr ?? 0;

  return (
    <div className="space-y-10 animate-fadeIn">
      <div className="text-center sm:text-left space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-1">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          <span>Portfolio Performance Analyzer</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Mutual Fund XIRR &amp; CAGR Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
          Measure your true annualized mutual fund returns—use CAGR for a single lumpsum or XIRR for irregular SIPs, top-ups, and partial redemptions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 fintech-card p-6 sm:p-8 space-y-6 bg-white shadow-fintech border border-slate-200/90 rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="inline-flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setMode('cagr')}
                className={`px-4 py-2 rounded-lg transition-colors cursor-pointer ${
                  mode === 'cagr' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                CAGR (Single Investment)
              </button>
              <button
                type="button"
                onClick={() => setMode('xirr')}
                className={`px-4 py-2 rounded-lg transition-colors cursor-pointer ${
                  mode === 'xirr' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                XIRR (Multiple Cashflows)
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setInitialVal(100000);
                setFinalVal(210000);
                setYears(5);
                setCashflows(DEFAULT_CASHFLOWS);
              }}
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-700 bg-slate-50 hover:bg-emerald-50 px-3 py-2 rounded-lg cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {mode === 'cagr' ? (
            <div className="space-y-6">
              <SliderField
                id="cagr-initial"
                label="Initial Investment Value"
                icon="₹"
                value={initialVal}
                onChange={setInitialVal}
                min={5000}
                max={10000000}
                step={5000}
                prefix="₹"
                minLabel="₹5,000"
                midLabel={formatCompactINR(initialVal)}
                maxLabel="₹1 Crore"
                presets={[50000, 100000, 500000, 1000000]}
                formatPreset={(v) => formatCompactINR(v)}
              />
              <SliderField
                id="cagr-final"
                label="Final / Current Portfolio Value"
                icon={<Calculator className="w-3.5 h-3.5" />}
                iconBgClass="bg-emerald-50 text-emerald-600"
                value={finalVal}
                onChange={setFinalVal}
                min={5000}
                max={25000000}
                step={10000}
                prefix="₹"
                minLabel="₹5,000"
                midLabel={formatCompactINR(finalVal)}
                maxLabel="₹2.5 Crore"
                presets={[150000, 250000, 500000, 1500000]}
                formatPreset={(v) => formatCompactINR(v)}
              />
              <SliderField
                id="cagr-years"
                label="Holding Duration"
                icon="Y"
                iconBgClass="bg-indigo-50 text-indigo-600"
                value={years}
                onChange={setYears}
                min={1}
                max={35}
                step={1}
                suffix="Yrs"
                minLabel="1 Year"
                midLabel={`${years} Years`}
                maxLabel="35 Years"
                presets={[1, 3, 5, 10, 15]}
                formatPreset={(v) => `${v} Yrs`}
                allowExceedMax={false}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                Enter investments / outflows as <strong>negative</strong> amounts (e.g. <code>-50000</code>) and current portfolio value / redemptions as <strong>positive</strong> amounts (e.g. <code>192000</code>).
              </p>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {cashflows.map((row) => (
                  <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="date"
                      value={row.date}
                      onChange={(e) => updateRow(row.id, 'date', e.target.value)}
                      className="col-span-5 px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
                    />
                    <input
                      type="number"
                      value={row.amount}
                      onChange={(e) => updateRow(row.id, 'amount', e.target.value)}
                      className={`col-span-6 px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-right tabular-nums ${
                        Number(row.amount) >= 0 ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
                      aria-label="Remove cashflow row"
                      className="col-span-1 p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addRow}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/70 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Cashflow Entry</span>
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="fintech-card p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-2xl shadow-fintech border border-slate-800 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {mode === 'cagr' ? 'Annualized Return (CAGR)' : 'Extended Internal Rate of Return (XIRR)'}
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums">
              {mode === 'xirr' && xirrStats.xirr === null
                ? 'N/A'
                : `${headlinePct.toFixed(2)}%`}
              <span className="text-lg font-medium text-emerald-400 ml-1.5">p.a.</span>
            </div>
            {mode === 'xirr' && xirrStats.xirr === null && (
              <p className="text-xs text-amber-300">
                Include at least one negative investment and one positive current/redemption value on different dates.
              </p>
            )}

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-700/70 text-xs tabular-nums">
              <div>
                <span className="text-slate-400 block">Total Invested</span>
                <span className="text-base font-bold text-white">
                  {formatCompactINR(mode === 'cagr' ? initialVal : xirrStats.invested)}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Net Profit / Gain</span>
                <span className={`text-base font-bold ${(mode === 'cagr' ? cagrStats.absGain : xirrStats.gain) >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCompactINR(mode === 'cagr' ? cagrStats.absGain : xirrStats.gain)}
                </span>
              </div>
            </div>
          </div>

          <ShareResultBar
            tabId="xirr"
            calculatorName={mode === 'cagr' ? 'CAGR Calculator' : 'XIRR Calculator'}
            queryParams={mode === 'cagr' ? { iv: initialVal, fv: finalVal, yrs: years } : {}}
            whatsappText={`My Mutual Fund ${mode.toUpperCase()} Return: ${headlinePct.toFixed(2)}% p.a. (${mode === 'cagr' ? `${formatCompactINR(initialVal)} → ${formatCompactINR(finalVal)} in ${years} yrs` : `Invested ${formatCompactINR(xirrStats.invested)} → ${formatCompactINR(xirrStats.returned)}`}).`}
            scenarioData={{
              inputsSummary: mode === 'cagr' ? `${formatCompactINR(initialVal)} → ${formatCompactINR(finalVal)} (${years}Y)` : `${cashflows.length} cashflows`,
              investedText: formatCompactINR(mode === 'cagr' ? initialVal : xirrStats.invested),
              resultText: `${headlinePct.toFixed(2)}% p.a.`,
            }}
            onOpenSaved={onOpenSaved}
          />
        </div>
      </div>

      <LeadCtaBanner
        onOpenModal={() => setIsModalOpen(true)}
        title="Want a portfolio XIRR benchmark & rebalancing review?"
        subtitle="Compare your mutual fund XIRR against Nifty 50 / Flexi-cap category averages."
      />

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        calculatorType="XIRR / CAGR Calculator"
        investmentOrLoanAmount={formatCompactINR(mode === 'cagr' ? initialVal : xirrStats.invested)}
        tenure={mode === 'cagr' ? `${years} Years` : `${cashflows.length} Cashflows`}
        rate={`${headlinePct.toFixed(2)}% p.a.`}
        projectedResult={`Net Gain: ${formatCompactINR(mode === 'cagr' ? cagrStats.absGain : xirrStats.gain)}`}
      />

      <CalculatorSeoGuide tabId="xirr" />
    </div>
  );
}
