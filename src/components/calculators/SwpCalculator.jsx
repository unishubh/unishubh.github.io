import React, { useState, useMemo } from 'react';
import {
  Wallet,
  Calendar,
  Percent,
  RefreshCw,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from 'recharts';
import SliderField from '../SliderField';
import ShareResultBar from '../ShareResultBar';
import LeadCaptureModal from '../LeadCaptureModal';
import LeadCtaBanner from '../LeadCtaBanner';
import CalculatorSeoGuide from '../CalculatorSeoGuide';
import { formatCompactINR, formatINR, readQueryNumber } from '../../utils/formatters';

export default function SwpCalculator({ onOpenSaved }) {
  const [initialCorpus, setInitialCorpus] = useState(() => readQueryNumber('corpus', 5000000, 100000, 200000000));
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState(() => readQueryNumber('wd', 35000, 1000, 1000000));
  const [expectedReturnRate, setExpectedReturnRate] = useState(() => readQueryNumber('r', 10, 1, 25));
  const [durationYears, setDurationYears] = useState(() => readQueryNumber('yrs', 15, 1, 40));
  const [annualStepUp, setAnnualStepUp] = useState(() => readQueryNumber('inf', 5, 0, 15));
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { finalBalance, totalWithdrawn, totalInterestEarned, depletedMonth, yearlySeries } = useMemo(() => {
    const startCorpus = Number(initialCorpus) || 0;
    const baseWithdrawal = Number(monthlyWithdrawal) || 0;
    const annualRate = Number(expectedReturnRate) || 0;
    const years = Number(durationYears) || 0;
    const stepUp = Number(annualStepUp) || 0;

    const monthlyRate = annualRate / 12 / 100;
    let balance = startCorpus;
    let withdrawnAcc = 0;
    let depletedAt = null;
    const series = [{ year: 0, balance: Math.round(startCorpus), withdrawn: 0 }];

    for (let y = 1; y <= years; y++) {
      const yrWithdrawal = baseWithdrawal * Math.pow(1 + stepUp / 100, y - 1);
      for (let m = 1; m <= 12; m++) {
        if (balance <= 0) {
          if (depletedAt === null) depletedAt = (y - 1) * 12 + m;
          break;
        }
        balance = balance * (1 + monthlyRate);
        const actualDraw = Math.min(balance, yrWithdrawal);
        balance -= actualDraw;
        withdrawnAcc += actualDraw;
        if (balance <= 0 && depletedAt === null) {
          depletedAt = (y - 1) * 12 + m;
          balance = 0;
        }
      }
      series.push({
        year: y,
        balance: Math.round(balance),
        withdrawn: Math.round(withdrawnAcc),
      });
    }

    const interestEarned = Math.max(0, balance + withdrawnAcc - startCorpus);

    return {
      finalBalance: Math.round(balance),
      totalWithdrawn: Math.round(withdrawnAcc),
      totalInterestEarned: Math.round(interestEarned),
      depletedMonth: depletedAt,
      yearlySeries: series,
    };
  }, [initialCorpus, monthlyWithdrawal, expectedReturnRate, durationYears, annualStepUp]);

  const handleReset = () => {
    setInitialCorpus(5000000);
    setMonthlyWithdrawal(35000);
    setExpectedReturnRate(10);
    setDurationYears(15);
    setAnnualStepUp(5);
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      <div className="text-center sm:text-left space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-1">
          <Wallet className="w-3.5 h-3.5 text-emerald-600" />
          <span>Retirement &amp; Monthly Income Planner</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          SWP (Systematic Withdrawal Plan) Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
          Simulate a regular monthly pension from your mutual fund corpus—with optional inflation step-ups—and check whether your wealth outlasts your retirement horizon.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="fintech-card p-6 sm:p-8 space-y-7 bg-white shadow-fintech border border-slate-200/90 rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">SWP Parameters</h2>
                <p className="text-xs text-slate-500 mt-0.5">Set corpus, monthly income needed, and return expectation</p>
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
              id="swp-corpus"
              label="Total Initial Corpus"
              icon="₹"
              value={initialCorpus}
              onChange={setInitialCorpus}
              min={500000}
              max={50000000}
              step={100000}
              prefix="₹"
              minLabel="₹5 Lakh"
              midLabel={formatCompactINR(initialCorpus)}
              maxLabel="₹5 Crore"
              presets={[1000000, 2500000, 5000000, 10000000, 20000000]}
              formatPreset={(v) => formatCompactINR(v)}
            />

            <SliderField
              id="swp-withdrawal"
              label="Monthly Withdrawal (Year 1)"
              icon={<TrendingDown className="w-3.5 h-3.5" />}
              iconBgClass="bg-rose-50 text-rose-600"
              value={monthlyWithdrawal}
              onChange={setMonthlyWithdrawal}
              min={5000}
              max={300000}
              step={1000}
              prefix="₹"
              minLabel="₹5,000"
              midLabel={`${formatINR(monthlyWithdrawal)} / mo (${((monthlyWithdrawal * 12 * 100) / Math.max(1, initialCorpus)).toFixed(1)}%/yr)`}
              maxLabel="₹3,00,000"
              presets={[20000, 35000, 50000, 75000, 100000]}
              formatPreset={(v) => `₹${v / 1000}k`}
            />

            <SliderField
              id="swp-return"
              label="Expected Annual Return"
              icon={<Percent className="w-3.5 h-3.5" />}
              iconBgClass="bg-amber-50 text-amber-600"
              value={expectedReturnRate}
              onChange={setExpectedReturnRate}
              min={4}
              max={18}
              step={0.5}
              suffix="%"
              minLabel="4%"
              midLabel={`${expectedReturnRate}% p.a.`}
              maxLabel="18%"
              presets={[7, 9, 10, 12]}
              formatPreset={(v) => `${v}%`}
              allowExceedMax={false}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <SliderField
                id="swp-years"
                label="Withdrawal Tenure"
                icon={<Calendar className="w-3.5 h-3.5" />}
                iconBgClass="bg-indigo-50 text-indigo-600"
                value={durationYears}
                onChange={setDurationYears}
                min={5}
                max={35}
                step={1}
                suffix="Yrs"
                minLabel="5 Yrs"
                midLabel={`${durationYears} Years`}
                maxLabel="35 Yrs"
                allowExceedMax={false}
              />

              <SliderField
                id="swp-stepup"
                label="Annual Inflation Increase"
                icon={<TrendingUp className="w-3.5 h-3.5" />}
                iconBgClass="bg-purple-50 text-purple-600"
                value={annualStepUp}
                onChange={setAnnualStepUp}
                min={0}
                max={12}
                step={1}
                suffix="%"
                minLabel="0% (Fixed)"
                midLabel={annualStepUp > 0 ? `+${annualStepUp}%/yr draw` : 'Fixed draw'}
                maxLabel="12%"
                allowExceedMax={false}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="fintech-card p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-2xl shadow-fintech border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Final Remaining Corpus
              </span>
              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${depletedMonth ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'}`}>
                {depletedMonth ? `Depleted in ${(depletedMonth / 12).toFixed(1)} yrs` : `Sustainable for ${durationYears}+ yrs`}
              </span>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
              {formatINR(finalBalance)}
            </div>

            {depletedMonth && (
              <div className="flex items-start gap-2 text-xs text-rose-200 bg-rose-950/60 border border-rose-700/60 p-3 rounded-xl">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>
                  At this withdrawal &amp; inflation pace, corpus runs out at <strong>Month {depletedMonth}</strong> ({(depletedMonth / 12).toFixed(1)} years). Lower monthly draw or annual step-up to sustain full {durationYears} years.
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-700/70 text-xs tabular-nums">
              <div>
                <span className="text-slate-400 block">Total Withdrawn</span>
                <span className="text-base font-bold text-white">{formatCompactINR(totalWithdrawn)}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Compounding Earned</span>
                <span className="text-base font-bold text-emerald-400">+{formatCompactINR(totalInterestEarned)}</span>
              </div>
            </div>
          </div>

          <div className="fintech-card p-5 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-2">
            <h3 className="text-sm font-bold text-slate-900">Corpus Balance Trajectory</h3>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={yearlySeries} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="swpBalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => `Y${v}`} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => formatCompactINR(v).replace('₹', '')} />
                  <RechartsTooltip
                    formatter={(value, name) => [formatINR(value), name === 'balance' ? 'Remaining Corpus' : 'Cumulative Withdrawn']}
                    labelFormatter={(y) => `Year ${y}`}
                  />
                  <Area type="monotone" dataKey="balance" stroke="#10b981" strokeWidth={2.5} fill="url(#swpBalGrad)" />
                  <Area type="monotone" dataKey="withdrawn" stroke="#334155" strokeWidth={1.8} strokeDasharray="4 4" fill="none" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <ShareResultBar
            tabId="swp"
            calculatorName="SWP Calculator"
            queryParams={{ corpus: initialCorpus, wd: monthlyWithdrawal, r: expectedReturnRate, yrs: durationYears, inf: annualStepUp }}
            whatsappText={`My SWP Income Plan: Corpus ${formatCompactINR(initialCorpus)}, drawing ${formatINR(monthlyWithdrawal)}/mo (+${annualStepUp}%/yr) @ ${expectedReturnRate}% for ${durationYears} yrs → Total Withdrawn: ${formatCompactINR(totalWithdrawn)}, Ending Balance: ${formatCompactINR(finalBalance)}.`}
            scenarioData={{
              inputsSummary: `${formatCompactINR(initialCorpus)} · ${formatINR(monthlyWithdrawal)}/mo · ${durationYears}Y`,
              investedText: formatCompactINR(totalWithdrawn),
              resultText: `${formatCompactINR(finalBalance)} left`,
            }}
            onOpenSaved={onOpenSaved}
          />
        </div>
      </div>

      <LeadCtaBanner
        onOpenModal={() => setIsModalOpen(true)}
        title="Planning retirement monthly income from mutual funds?"
        subtitle={`Structure a tax-efficient SWP bucket strategy for your ${formatCompactINR(initialCorpus)} corpus.`}
      />

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        calculatorType="SWP Calculator"
        investmentOrLoanAmount={`Corpus: ${formatCompactINR(initialCorpus)}`}
        tenure={`${durationYears} Years`}
        rate={`${expectedReturnRate}% p.a.`}
        projectedResult={`Draw ${formatINR(monthlyWithdrawal)}/mo · End: ${formatCompactINR(finalBalance)}`}
      />

      <CalculatorSeoGuide tabId="swp" />
    </div>
  );
}
