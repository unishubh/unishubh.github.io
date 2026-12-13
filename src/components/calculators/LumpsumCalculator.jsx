import React, { useState, useMemo } from 'react';
import { Layers, Calendar, Percent, RefreshCw, HelpCircle, ChevronDown } from 'lucide-react';
import CalculatorResults from '../CalculatorResults';
import SliderField from '../SliderField';
import ShareResultBar from '../ShareResultBar';
import LeadCaptureModal from '../LeadCaptureModal';
import LeadCtaBanner from '../LeadCtaBanner';
import CalculatorSeoGuide from '../CalculatorSeoGuide';
import { formatCompactINR, formatINR, readQueryNumber } from '../../utils/formatters';

export default function LumpsumCalculator({ onOpenSaved }) {
  const [totalInvestment, setTotalInvestment] = useState(() =>
    readQueryNumber('amt', 100000, 5000, 100000000)
  );
  const [investmentPeriod, setInvestmentPeriod] = useState(() =>
    readQueryNumber('yrs', 10, 1, 40)
  );
  const [expectedReturnRate, setExpectedReturnRate] = useState(() =>
    readQueryNumber('r', 12, 1, 30)
  );
  const [adjustInflation, setAdjustInflation] = useState(() =>
    readQueryNumber('inf', 0, 0, 1) === 1
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(true);

  const { totalInvested, estimatedReturns, maturityValue, yearlySeries } = useMemo(() => {
    const P = Number(totalInvestment) || 0;
    const t = Number(investmentPeriod) || 0;
    const r = Number(expectedReturnRate) || 0;

    const maturity = P * Math.pow(1 + r / 100, t);
    const gains = Math.max(0, maturity - P);

    const series = [];
    for (let y = 0; y <= t; y++) {
      series.push({
        year: y,
        corpus: Math.round(P * Math.pow(1 + r / 100, y)),
        invested: Math.round(P),
      });
    }

    return {
      totalInvested: P,
      estimatedReturns: Math.round(gains),
      maturityValue: Math.round(maturity),
      yearlySeries: series,
    };
  }, [totalInvestment, investmentPeriod, expectedReturnRate]);

  const handleReset = () => {
    setTotalInvestment(100000);
    setInvestmentPeriod(10);
    setExpectedReturnRate(12);
    setAdjustInflation(false);
  };

  const queryParams = {
    amt: totalInvestment,
    yrs: investmentPeriod,
    r: expectedReturnRate,
    ...(adjustInflation ? { inf: 1 } : {}),
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      <div className="text-center sm:text-left space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-1">
          <Layers className="w-3.5 h-3.5 text-emerald-600" />
          <span>One-Time Investment Compounding</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Lump Sum Investment Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
          Simulate the compound growth of your one-time mutual fund investment over your chosen horizon, with year-by-year growth curve and inflation check.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 fintech-card p-6 sm:p-8 space-y-7 bg-white shadow-fintech border border-slate-200/90 rounded-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Investment Parameters</h2>
              <p className="text-xs text-slate-500 mt-0.5">Configure your initial lumpsum capital and duration</p>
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
            id="lumpsum-amount"
            label="Total Lumpsum Investment"
            icon="₹"
            value={totalInvestment}
            onChange={setTotalInvestment}
            min={5000}
            max={10000000}
            step={5000}
            prefix="₹"
            minLabel="₹5,000"
            midLabel={`${formatCompactINR(totalInvestment)} one-time`}
            maxLabel="₹1 Crore"
            presets={[25000, 100000, 500000, 1000000, 2500000]}
            formatPreset={(v) => formatCompactINR(v)}
          />

          <SliderField
            id="lumpsum-period"
            label="Investment Horizon"
            icon={<Calendar className="w-3.5 h-3.5" />}
            iconBgClass="bg-indigo-50 text-indigo-600"
            value={investmentPeriod}
            onChange={setInvestmentPeriod}
            min={1}
            max={35}
            step={1}
            suffix="Yrs"
            minLabel="1 Year"
            midLabel={`${investmentPeriod} Years`}
            maxLabel="35 Years"
            presets={[3, 5, 10, 15, 20]}
            formatPreset={(v) => `${v} Years`}
            allowExceedMax={false}
          />

          <SliderField
            id="lumpsum-rate"
            label="Expected Return Rate (p.a)"
            icon={<Percent className="w-3.5 h-3.5" />}
            iconBgClass="bg-amber-50 text-amber-600"
            value={expectedReturnRate}
            onChange={setExpectedReturnRate}
            min={1}
            max={30}
            step={0.5}
            suffix="%"
            minLabel="1%"
            midLabel={`${expectedReturnRate}% CAGR`}
            maxLabel="30%"
            presets={[
              { label: '8% (Debt)', value: 8 },
              { label: '12% (Equity)', value: 12 },
              { label: '15% (Growth)', value: 15 },
            ]}
            allowExceedMax={false}
          />
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <CalculatorResults
            totalInvested={totalInvested}
            estimatedReturns={estimatedReturns}
            maturityValue={maturityValue}
            years={investmentPeriod}
            expectedReturnRate={expectedReturnRate}
            yearlySeries={yearlySeries}
            adjustInflation={adjustInflation}
            onToggleInflation={setAdjustInflation}
          />

          <ShareResultBar
            tabId="lumpsum"
            calculatorName="Lumpsum Calculator"
            queryParams={queryParams}
            whatsappText={`My Mutual Fund Lumpsum Plan: ${formatCompactINR(totalInvestment)} for ${investmentPeriod} yrs @ ${expectedReturnRate}% CAGR → Maturity: ${formatCompactINR(maturityValue)} (${formatCompactINR(estimatedReturns)} gains).`}
            scenarioData={{
              inputsSummary: `${formatCompactINR(totalInvestment)} one-time · ${investmentPeriod}Y · ${expectedReturnRate}%`,
              investedText: formatCompactINR(totalInvested),
              resultText: formatCompactINR(maturityValue),
            }}
            onOpenSaved={onOpenSaved}
          />
        </div>
      </div>

      <LeadCtaBanner
        onOpenModal={() => setIsModalOpen(true)}
        title="Want a personalized Lump Sum wealth blueprint?"
        subtitle={`Receive a custom STP & asset-allocation plan for your ${formatCompactINR(totalInvestment)} investment over ${investmentPeriod} years.`}
      />

      <div className="fintech-card p-6 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-4">
        <button
          type="button"
          aria-expanded={openFaq}
          onClick={() => setOpenFaq(!openFaq)}
          className="w-full flex items-center justify-between text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">When should you consider a Lump Sum investment?</h3>
          </div>
          <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq ? 'rotate-180 text-emerald-600' : ''}`} />
        </button>

        <div className={`pt-3 border-t border-slate-100 text-sm text-slate-600 space-y-3 leading-relaxed ${openFaq ? 'block' : 'hidden'}`}>
          <p>
            A lump sum investment is ideal when you receive a windfall—such as an annual performance bonus, maturity of an endowment policy, or property sale proceeds.
          </p>
          <p>
            <strong>💡 Pro Tip - Systematic Transfer Plan (STP):</strong> If equity valuations are elevated and you hesitate to invest a large lump sum all at once, park the capital in a Liquid / Ultra-Short Term Debt fund and run a monthly STP into an Equity Fund to average your entry.
          </p>
        </div>
      </div>

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        calculatorType="Lump Sum Calculator"
        investmentOrLoanAmount={formatINR(totalInvested)}
        tenure={`${investmentPeriod} Years`}
        rate={`${expectedReturnRate}% p.a.`}
        projectedResult={`Maturity: ${formatINR(maturityValue)}`}
      />

      <CalculatorSeoGuide tabId="lumpsum" />
    </div>
  );
}
