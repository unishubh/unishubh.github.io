import React, { useState, useMemo } from 'react';
import { Scale, Calendar, Percent, RefreshCw } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import SliderField from '../SliderField';
import ShareResultBar from '../ShareResultBar';
import LeadCaptureModal from '../LeadCaptureModal';
import LeadCtaBanner from '../LeadCtaBanner';
import CalculatorSeoGuide from '../CalculatorSeoGuide';
import { formatCompactINR, formatINR, readQueryNumber } from '../../utils/formatters';

export default function CompareCalculator({ onOpenSaved }) {
  const [monthlyInvestment, setMonthlyInvestment] = useState(() => readQueryNumber('sip', 10000, 500, 1000000));
  const [tenureYears, setTenureYears] = useState(() => readQueryNumber('yrs', 15, 1, 35));
  const [mfRate, setMfRate] = useState(() => readQueryNumber('r', 12, 6, 22));
  const [fdRate, setFdRate] = useState(() => readQueryNumber('fd', 6.8, 4, 10));
  const [ppfRate, setPpfRate] = useState(() => readQueryNumber('ppf', 7.1, 5, 10));
  const [taxSlab, setTaxSlab] = useState(() => readQueryNumber('slab', 30, 0, 30));
  const [adjustInflation, setAdjustInflation] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { totalInvested, mfPostTax, ppfFinal, fdPostTax, realFactor, chartData } = useMemo(() => {
    const P = Number(monthlyInvestment) || 0;
    const yrs = Number(tenureYears) || 1;
    const n = yrs * 12;
    const invested = P * n;
    const infFactor = adjustInflation ? Math.pow(1.06, yrs) : 1;

    const sipFv = (annualRate) => {
      const r = annualRate / 12 / 100;
      if (r <= 0) return invested;
      return P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    };

    const mfGross = sipFv(mfRate);
    const mfGains = Math.max(0, mfGross - invested);
    const mfTax = yrs >= 1 ? Math.max(0, mfGains - 125000) * 0.125 : mfGains * 0.2;
    const mfNet = Math.round((mfGross - mfTax) / infFactor);

    const ppfNet = Math.round(sipFv(ppfRate) / infFactor); // Tax-free EEE

    const fdEffRate = fdRate * (1 - (taxSlab / 100) * 1.04);
    const fdNet = Math.round(sipFv(fdEffRate) / infFactor);

    return {
      totalInvested: Math.round(invested),
      mfPostTax: mfNet,
      ppfFinal: ppfNet,
      fdPostTax: fdNet,
      realFactor: infFactor,
      chartData: [
        { name: 'Mutual Fund SIP', value: mfNet, color: '#10b981' },
        { name: 'PPF (Tax-Free)', value: ppfNet, color: '#0ea5e9' },
        { name: 'Bank RD / FD', value: fdNet, color: '#64748b' },
      ],
    };
  }, [monthlyInvestment, tenureYears, mfRate, fdRate, ppfRate, taxSlab, adjustInflation]);

  const wealthGap = Math.max(0, mfPostTax - fdPostTax);

  return (
    <div className="space-y-10 animate-fadeIn">
      <div className="text-center sm:text-left space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-1">
          <Scale className="w-3.5 h-3.5 text-emerald-600" />
          <span>Post-Tax &amp; Inflation Comparison</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Mutual Fund SIP vs FD vs PPF Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
          Compare post-tax, inflation-adjusted returns of an Equity Mutual Fund SIP against PPF and Bank FDs / RDs across income tax slabs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 fintech-card p-6 sm:p-8 space-y-7 bg-white shadow-fintech border border-slate-200/90 rounded-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Comparison Parameters</h2>
              <p className="text-xs text-slate-500 mt-0.5">All figures factor in LTCG / slab tax automatically</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMonthlyInvestment(10000);
                setTenureYears(15);
                setMfRate(12);
                setFdRate(6.8);
                setPpfRate(7.1);
                setTaxSlab(30);
                setAdjustInflation(false);
              }}
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-700 bg-slate-50 hover:bg-emerald-50 px-3 py-2 rounded-lg cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <SliderField
            id="cmp-sip"
            label="Monthly Savings Amount"
            icon="₹"
            value={monthlyInvestment}
            onChange={setMonthlyInvestment}
            min={500}
            max={150000}
            step={500}
            prefix="₹"
            minLabel="₹500"
            midLabel={`${formatCompactINR(monthlyInvestment)} / mo`}
            maxLabel="₹1.5 Lakh"
            presets={[2000, 5000, 10000, 25000, 50000]}
            formatPreset={(v) => `₹${v >= 1000 ? `${v / 1000}k` : v}`}
          />

          <SliderField
            id="cmp-yrs"
            label="Investment Horizon"
            icon={<Calendar className="w-3.5 h-3.5" />}
            iconBgClass="bg-indigo-50 text-indigo-600"
            value={tenureYears}
            onChange={setTenureYears}
            min={1}
            max={30}
            step={1}
            suffix="Yrs"
            minLabel="1 Year"
            midLabel={`${tenureYears} Years`}
            maxLabel="30 Years"
            presets={[5, 10, 15, 20]}
            formatPreset={(v) => `${v} Yrs`}
            allowExceedMax={false}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 space-y-1.5">
              <label htmlFor="cmp-mf" className="text-xs font-bold text-emerald-900 block">Equity MF Return %</label>
              <input
                id="cmp-mf"
                type="number"
                step="0.5"
                min="4"
                max="25"
                value={mfRate}
                onChange={(e) => setMfRate(Number(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-lg bg-white border border-emerald-200 font-bold text-slate-900 text-sm tabular-nums"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200/80 space-y-1.5">
              <label htmlFor="cmp-ppf" className="text-xs font-bold text-sky-900 block">PPF Rate % (EEE)</label>
              <input
                id="cmp-ppf"
                type="number"
                step="0.1"
                min="4"
                max="12"
                value={ppfRate}
                onChange={(e) => setPpfRate(Number(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-lg bg-white border border-sky-200 font-bold text-slate-900 text-sm tabular-nums"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <label htmlFor="cmp-fd" className="text-xs font-bold text-slate-800 block">Bank FD / RD Rate %</label>
              <input
                id="cmp-fd"
                type="number"
                step="0.1"
                min="3"
                max="12"
                value={fdRate}
                onChange={(e) => setFdRate(Number(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-bold text-slate-900 text-sm tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Your Tax Slab (for FD Interest)</span>
              <div className="flex gap-1.5">
                {[0, 10, 20, 30].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setTaxSlab(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      taxSlab === s ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {s}%
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAdjustInflation(!adjustInflation)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                adjustInflation
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {adjustInflation ? 'Showing Today’s Value (6% Inf.)' : 'Adjust for 6% Inflation'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="fintech-card p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl shadow-fintech border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              SIP Advantage Over Bank FD (Post-Tax)
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
              +{formatINR(wealthGap)}
            </div>
            <p className="text-xs text-slate-300">
              Extra {adjustInflation ? 'inflation-adjusted ' : ''}post-tax wealth created by Mutual Fund SIP vs Bank RD/FD over {tenureYears} years ({formatCompactINR(totalInvested)} invested).
            </p>
          </div>

          <div className="fintech-card p-5 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Post-Tax Corpus ({adjustInflation ? "Today's Purchasing Power" : 'Future Value'})
            </h3>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => formatCompactINR(v).replace('₹', '')} />
                  <RechartsTooltip formatter={(v) => formatINR(v)} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 text-xs tabular-nums">
              <div className="flex justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                <span className="font-semibold text-emerald-900">Mutual Fund SIP ({mfRate}% gross)</span>
                <span className="font-bold text-emerald-800">{formatCompactINR(mfPostTax)}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-sky-50 border border-sky-100">
                <span className="font-semibold text-sky-900">PPF ({ppfRate}% tax-free)</span>
                <span className="font-bold text-sky-800">{formatCompactINR(ppfFinal)}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-semibold text-slate-800">Bank FD/RD ({fdRate}% @ {taxSlab}% tax)</span>
                <span className="font-bold text-slate-900">{formatCompactINR(fdPostTax)}</span>
              </div>
            </div>
          </div>

          <ShareResultBar
            tabId="compare"
            calculatorName="SIP vs FD vs PPF"
            queryParams={{ sip: monthlyInvestment, yrs: tenureYears, r: mfRate, fd: fdRate, ppf: ppfRate, slab: taxSlab }}
            whatsappText={`SIP vs FD vs PPF (${formatINR(monthlyInvestment)}/mo for ${tenureYears} yrs, ${taxSlab}% slab): Equity MF SIP = ${formatCompactINR(mfPostTax)} | PPF = ${formatCompactINR(ppfFinal)} | Bank FD = ${formatCompactINR(fdPostTax)} (Post-Tax).`}
            scenarioData={{
              inputsSummary: `${formatCompactINR(monthlyInvestment)}/mo · ${tenureYears}Y · ${taxSlab}% slab`,
              investedText: formatCompactINR(totalInvested),
              resultText: `MF ${formatCompactINR(mfPostTax)} vs FD ${formatCompactINR(fdPostTax)}`,
            }}
            onOpenSaved={onOpenSaved}
          />
        </div>
      </div>

      <LeadCtaBanner
        onOpenModal={() => setIsModalOpen(true)}
        title="Ready to shift idle FD savings into a goal-aligned Mutual Fund plan?"
        subtitle={`Bridge the ${formatCompactINR(wealthGap)} post-tax wealth gap with a diversified SIP strategy.`}
      />

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        calculatorType="SIP vs FD vs PPF Comparison"
        investmentOrLoanAmount={`${formatINR(monthlyInvestment)}/mo`}
        tenure={`${tenureYears} Years`}
        rate={`MF ${mfRate}% vs FD ${fdRate}%`}
        projectedResult={`SIP Advantage: +${formatCompactINR(wealthGap)}`}
      />

      <CalculatorSeoGuide tabId="compare" />
    </div>
  );
}
