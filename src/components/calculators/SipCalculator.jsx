import React, { useState, useMemo } from 'react';
import CalculatorInputs from '../CalculatorInputs';
import CalculatorResults from '../CalculatorResults';
import GrowthMilestones from '../GrowthMilestones';
import EducationalSection from '../EducationalSection';
import LeadCaptureModal from '../LeadCaptureModal';
import LeadCtaBanner from '../LeadCtaBanner';
import ShareResultBar from '../ShareResultBar';
import { Zap } from 'lucide-react';
import { formatCompactINR, formatINR, readQueryNumber } from '../../utils/formatters';

export default function SipCalculator({ onOpenSaved }) {
  const [monthlyInvestment, setMonthlyInvestment] = useState(() =>
    readQueryNumber('sip', 5000, 500, 10000000)
  );
  const [investmentPeriod, setInvestmentPeriod] = useState(() =>
    readQueryNumber('yrs', 10, 1, 40)
  );
  const [expectedReturnRate, setExpectedReturnRate] = useState(() =>
    readQueryNumber('r', 12, 1, 30)
  );
  const [lumpsumBoost, setLumpsumBoost] = useState(() =>
    readQueryNumber('ls', 0, 0, 50000000)
  );
  const [stepUpPercent, setStepUpPercent] = useState(() =>
    readQueryNumber('su', 0, 0, 25)
  );
  const [adjustInflation, setAdjustInflation] = useState(() =>
    readQueryNumber('inf', 0, 0, 1) === 1
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { totalInvested, maturityValue, estimatedReturns, yearlySeries } = useMemo(() => {
    const P0 = Number(monthlyInvestment) || 0;
    const years = Number(investmentPeriod) || 0;
    const annualRate = Number(expectedReturnRate) || 0;
    const L = Number(lumpsumBoost) || 0;
    const g = (Number(stepUpPercent) || 0) / 100;

    const r = annualRate / 12 / 100;

    let balance = L;
    let invested = L;
    const series = [{ year: 0, corpus: Math.round(L), invested: Math.round(L) }];

    for (let y = 1; y <= years; y++) {
      const mSip = g > 0 ? Math.round(P0 * Math.pow(1 + g, y - 1)) : P0;
      for (let m = 1; m <= 12; m++) {
        balance = (balance + mSip) * (1 + r);
        invested += mSip;
      }
      series.push({
        year: y,
        corpus: Math.round(balance),
        invested: Math.round(invested),
      });
    }

    const returns = Math.max(0, balance - invested);

    return {
      totalInvested: Math.round(invested),
      maturityValue: Math.round(balance),
      estimatedReturns: Math.round(returns),
      yearlySeries: series,
    };
  }, [monthlyInvestment, investmentPeriod, expectedReturnRate, lumpsumBoost, stepUpPercent]);

  const handleReset = () => {
    setMonthlyInvestment(5000);
    setInvestmentPeriod(10);
    setExpectedReturnRate(12);
    setLumpsumBoost(0);
    setStepUpPercent(0);
    setAdjustInflation(false);
  };

  const queryParams = {
    sip: monthlyInvestment,
    yrs: investmentPeriod,
    r: expectedReturnRate,
    ...(lumpsumBoost > 0 ? { ls: lumpsumBoost } : {}),
    ...(stepUpPercent > 0 ? { su: stepUpPercent } : {}),
    ...(adjustInflation ? { inf: 1 } : {}),
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Hero Header */}
      <div className="text-center sm:text-left space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-1">
          <Zap className="w-3.5 h-3.5 text-emerald-600" />
          <span>Instant SIP Compounding Simulator</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Mutual Fund &amp; SIP Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
          Calculate mutual fund SIP returns, total invested capital, and compounding wealth growth in real time. Add an optional initial lumpsum, annual step-up, or 6% inflation adjustment.
        </p>
      </div>

      {/* Calculator Grid: Mobile shows Inputs -> Results -> Milestones; Desktop keeps sticky Results on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <CalculatorInputs
            monthlyInvestment={monthlyInvestment}
            setMonthlyInvestment={setMonthlyInvestment}
            investmentPeriod={investmentPeriod}
            setInvestmentPeriod={setInvestmentPeriod}
            expectedReturnRate={expectedReturnRate}
            setExpectedReturnRate={setExpectedReturnRate}
            lumpsumBoost={lumpsumBoost}
            setLumpsumBoost={setLumpsumBoost}
            stepUpPercent={stepUpPercent}
            setStepUpPercent={setStepUpPercent}
            onReset={handleReset}
          />
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 space-y-4">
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
            tabId="sip"
            calculatorName="Mutual Fund SIP"
            queryParams={queryParams}
            whatsappText={`My Mutual Fund SIP Plan: ${formatINR(monthlyInvestment)}/mo for ${investmentPeriod} yrs @ ${expectedReturnRate}% p.a.${stepUpPercent > 0 ? ` (+${stepUpPercent}%/yr step-up)` : ''}${lumpsumBoost > 0 ? ` + ${formatCompactINR(lumpsumBoost)} lumpsum` : ''} → Projected Maturity: ${formatCompactINR(maturityValue)} (${formatCompactINR(estimatedReturns)} gains).`}
            scenarioData={{
              inputsSummary: `${formatCompactINR(monthlyInvestment)}/mo · ${investmentPeriod}Y · ${expectedReturnRate}%${stepUpPercent > 0 ? ` · +${stepUpPercent}%/yr` : ''}`,
              investedText: formatCompactINR(totalInvested),
              resultText: formatCompactINR(maturityValue),
            }}
            onOpenSaved={onOpenSaved}
          />
        </div>

        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2">
          <GrowthMilestones
            monthlyInvestment={monthlyInvestment}
            expectedReturnRate={expectedReturnRate}
            currentYears={investmentPeriod}
            lumpsumBoost={lumpsumBoost}
            stepUpPercent={stepUpPercent}
          />
        </div>
      </div>

      <LeadCtaBanner
        onOpenModal={() => setIsModalOpen(true)}
        title="Want a personalized mutual fund portfolio blueprint?"
        subtitle={`Receive a custom plan based on your ₹${monthlyInvestment.toLocaleString('en-IN')}/mo contribution and ${investmentPeriod}-year horizon.`}
      />

      <EducationalSection />

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        calculatorType="SIP Calculator"
        investmentOrLoanAmount={`₹${monthlyInvestment.toLocaleString('en-IN')}/mo${lumpsumBoost > 0 ? ` + ${formatCompactINR(lumpsumBoost)}` : ''}`}
        tenure={`${investmentPeriod} Years`}
        rate={`${expectedReturnRate}% p.a.`}
        projectedResult={`Maturity: ${formatINR(maturityValue)}`}
      />
    </div>
  );
}
