import React, { useState, useMemo } from 'react';
import { ShieldCheck, Calendar, Percent, RefreshCw } from 'lucide-react';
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

export default function ElssCalculator({ onOpenSaved }) {
  const [annualInvestment, setAnnualInvestment] = useState(() => readQueryNumber('amt', 150000, 5000, 500000));
  const [tenureYears, setTenureYears] = useState(() => readQueryNumber('yrs', 5, 3, 25));
  const [elssReturn, setElssReturn] = useState(() => readQueryNumber('r', 13, 6, 25));
  const [taxSlab, setTaxSlab] = useState(() => readQueryNumber('slab', 30, 0, 30));
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    totalInvested,
    annualTaxSaved,
    totalTaxSaved,
    elssCorpus,
    ppfCorpus,
    fdPostTaxCorpus,
    comparisonData,
  } = useMemo(() => {
    const P = Number(annualInvestment) || 0;
    const yrs = Number(tenureYears) || 3;
    const eligible80C = Math.min(150000, P);
    const yearlyTaxSaved = Math.round(eligible80C * ((Number(taxSlab) || 0) / 100) * 1.04); // incl 4% cess
    const totalSaved = yearlyTaxSaved * yrs;
    const invested = P * yrs;

    // Annual compounding series (SIP-style yearly investment at start of year)
    const calcAnnualSeries = (ratePct) => {
      const r = ratePct / 100;
      let bal = 0;
      for (let y = 1; y <= yrs; y++) {
        bal = (bal + P) * (1 + r);
      }
      return Math.round(bal);
    };

    const elssGross = calcAnnualSeries(elssReturn);
    const elssGains = Math.max(0, elssGross - invested);
    const elssTax = Math.max(0, elssGains - 125000) * 0.125;
    const elssNet = Math.round(elssGross - elssTax);

    const ppfNet = calcAnnualSeries(7.1); // PPF is EEE
    const fdEffectiveRate = 6.8 * (1 - ((Number(taxSlab) || 0) / 100) * 1.04);
    const fdNet = calcAnnualSeries(fdEffectiveRate);

    return {
      totalInvested: invested,
      annualTaxSaved: yearlyTaxSaved,
      totalTaxSaved: totalSaved,
      elssCorpus: elssNet,
      ppfCorpus: ppfNet,
      fdPostTaxCorpus: fdNet,
      comparisonData: [
        { name: 'ELSS (Post-LTCG)', value: elssNet, color: '#10b981' },
        { name: 'PPF (7.1% Tax-Free)', value: ppfNet, color: '#0ea5e9' },
        { name: 'Tax-Saver FD (Post-Tax)', value: fdNet, color: '#64748b' },
      ],
    };
  }, [annualInvestment, tenureYears, elssReturn, taxSlab]);

  const handleReset = () => {
    setAnnualInvestment(150000);
    setTenureYears(5);
    setElssReturn(13);
    setTaxSlab(30);
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      <div className="text-center sm:text-left space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Section 80C Tax Saver (3-Year Lock-In)</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          ELSS Mutual Fund Tax Saver Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
          Calculate your annual Section 80C tax savings (up to ₹46,800/year) and compare post-tax ELSS wealth against PPF and 5-year Tax-Saver FDs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 fintech-card p-6 sm:p-8 space-y-7 bg-white shadow-fintech border border-slate-200/90 rounded-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Tax &amp; ELSS Parameters</h2>
              <p className="text-xs text-slate-500 mt-0.5">Section 80C deduction applies up to ₹1,50,000/yr under Old Tax Regime</p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-700 bg-slate-50 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <SliderField
            id="elss-annual"
            label="Annual ELSS Investment"
            icon="₹"
            value={annualInvestment}
            onChange={setAnnualInvestment}
            min={12000}
            max={300000}
            step={6000}
            prefix="₹"
            minLabel="₹12,000"
            midLabel={`${formatINR(annualInvestment)}/yr (${formatINR(annualInvestment / 12)}/mo)`}
            maxLabel="₹3,00,000"
            presets={[50000, 100000, 150000]}
            formatPreset={(v) => formatCompactINR(v)}
          />

          <SliderField
            id="elss-years"
            label="Investment Duration"
            icon={<Calendar className="w-3.5 h-3.5" />}
            iconBgClass="bg-indigo-50 text-indigo-600"
            value={tenureYears}
            onChange={setTenureYears}
            min={3}
            max={20}
            step={1}
            suffix="Yrs"
            minLabel="3 Yrs (Lock-In)"
            midLabel={`${tenureYears} Years`}
            maxLabel="20 Yrs"
            presets={[3, 5, 10, 15]}
            formatPreset={(v) => `${v} Yrs`}
            allowExceedMax={false}
          />

          <SliderField
            id="elss-rate"
            label="Expected ELSS Return (p.a)"
            icon={<Percent className="w-3.5 h-3.5" />}
            iconBgClass="bg-amber-50 text-amber-600"
            value={elssReturn}
            onChange={setElssReturn}
            min={6}
            max={22}
            step={0.5}
            suffix="%"
            minLabel="6%"
            midLabel={`${elssReturn}% p.a.`}
            maxLabel="22%"
            allowExceedMax={false}
          />

          <div className="space-y-2">
            <span className="text-sm font-semibold text-slate-700 block">Income Tax Slab (Old Regime)</span>
            <div className="grid grid-cols-4 gap-2">
              {[0, 5, 20, 30].map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => setTaxSlab(slab)}
                  className={`py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    taxSlab === slab
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {slab}% Slab
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="fintech-card p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-2xl shadow-fintech border border-slate-800 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Projected Post-Tax ELSS Corpus
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
              {formatINR(elssCorpus)}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-700/70 text-xs tabular-nums">
              <div>
                <span className="text-slate-400 block">Annual 80C Tax Saved</span>
                <span className="text-base font-bold text-emerald-400">{formatINR(annualTaxSaved)}/yr</span>
              </div>
              <div>
                <span className="text-slate-400 block">Total Tax Saved ({tenureYears}Y)</span>
                <span className="text-base font-bold text-white">{formatCompactINR(totalTaxSaved)}</span>
              </div>
            </div>
          </div>

          <div className="fintech-card p-5 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-3">
            <h3 className="text-sm font-bold text-slate-900">80C Post-Tax Wealth Comparison</h3>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => formatCompactINR(v).replace('₹', '')} />
                  <RechartsTooltip formatter={(v) => formatINR(v)} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {comparisonData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[11px] tabular-nums text-center pt-1">
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-900">
                <span className="block font-semibold">ELSS</span>
                <span className="font-bold">{formatCompactINR(elssCorpus)}</span>
              </div>
              <div className="p-2 rounded-lg bg-sky-50 text-sky-900">
                <span className="block font-semibold">PPF</span>
                <span className="font-bold">{formatCompactINR(ppfCorpus)}</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-100 text-slate-800">
                <span className="block font-semibold">Tax FD</span>
                <span className="font-bold">{formatCompactINR(fdPostTaxCorpus)}</span>
              </div>
            </div>
          </div>

          <ShareResultBar
            tabId="elss"
            calculatorName="ELSS Tax Saver"
            queryParams={{ amt: annualInvestment, yrs: tenureYears, r: elssReturn, slab: taxSlab }}
            whatsappText={`My ELSS 80C Plan: ${formatINR(annualInvestment)}/yr for ${tenureYears} yrs (${taxSlab}% slab) → Saves ${formatINR(annualTaxSaved)}/yr in tax & builds ${formatCompactINR(elssCorpus)} post-tax corpus!`}
            scenarioData={{
              inputsSummary: `${formatCompactINR(annualInvestment)}/yr · ${tenureYears}Y · ${taxSlab}% slab`,
              investedText: formatCompactINR(totalInvested),
              resultText: `${formatCompactINR(elssCorpus)} (+${formatCompactINR(totalTaxSaved)} tax saved)`,
            }}
            onOpenSaved={onOpenSaved}
          />
        </div>
      </div>

      <LeadCtaBanner
        onOpenModal={() => setIsModalOpen(true)}
        title="Need a curated Section 80C ELSS tax-saving shortlist?"
        subtitle={`Save up to ${formatINR(annualTaxSaved)}/yr in taxes while targeting long-term equity compounding.`}
      />

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        calculatorType="ELSS Tax Saver"
        investmentOrLoanAmount={`${formatINR(annualInvestment)}/yr`}
        tenure={`${tenureYears} Years`}
        rate={`${elssReturn}% p.a. (${taxSlab}% slab)`}
        projectedResult={`Corpus: ${formatCompactINR(elssCorpus)} · Tax Saved: ${formatCompactINR(totalTaxSaved)}`}
      />

      <CalculatorSeoGuide tabId="elss" />
    </div>
  );
}
