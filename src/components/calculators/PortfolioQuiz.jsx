import React, { useState, useMemo } from 'react';
import { Sparkles, CheckCircle2, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import LeadCaptureModal from '../LeadCaptureModal';
import CalculatorSeoGuide from '../CalculatorSeoGuide';
import { formatCompactINR, formatINR, trackEvent } from '../../utils/formatters';

export default function PortfolioQuiz({ onLaunchSip }) {
  const [ageGroup, setAgeGroup] = useState('26-35');
  const [monthlyIncome, setMonthlyIncome] = useState(100000);
  const [monthlySavings, setMonthlySavings] = useState(20000);
  const [riskProfile, setRiskProfile] = useState('balanced'); // 'conservative' | 'balanced' | 'growth'
  const [hasTermCover, setHasTermCover] = useState(true);
  const [hasEmergencyFund, setHasEmergencyFund] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const analysis = useMemo(() => {
    const savingsRate = monthlyIncome > 0 ? Math.round((monthlySavings / monthlyIncome) * 100) : 0;

    let score = 40;
    if (savingsRate >= 30) score += 25;
    else if (savingsRate >= 20) score += 18;
    else if (savingsRate >= 10) score += 10;

    if (hasTermCover) score += 15;
    if (hasEmergencyFund) score += 15;
    if (riskProfile !== 'conservative' && (ageGroup === '18-25' || ageGroup === '26-35')) score += 5;
    score = Math.min(100, score);

    let equityPct = 70;
    let debtPct = 20;
    let goldPct = 10;

    if (riskProfile === 'conservative' || ageGroup === '50+') {
      equityPct = 40;
      debtPct = 50;
      goldPct = 10;
    } else if (riskProfile === 'growth' && (ageGroup === '18-25' || ageGroup === '26-35')) {
      equityPct = 85;
      debtPct = 10;
      goldPct = 5;
    } else if (ageGroup === '36-49') {
      equityPct = 65;
      debtPct = 25;
      goldPct = 10;
    }

    const recommendedHorizon = ageGroup === '18-25' ? 25 : ageGroup === '26-35' ? 20 : ageGroup === '36-49' ? 15 : 8;
    const expectedRate = equityPct >= 75 ? 13 : equityPct >= 60 ? 12 : 9.5;
    const suggestedSip = Math.max(2000, Math.round((monthlySavings * 0.8) / 500) * 500);

    const n = recommendedHorizon * 12;
    const r = expectedRate / 12 / 100;
    const projectedCorpus = Math.round(suggestedSip * ((Math.pow(1 + r, n) - 1) / r) * (1 + r));
    const recommendedTermCover = monthlyIncome * 12 * 15;

    return {
      score,
      savingsRate,
      equityPct,
      debtPct,
      goldPct,
      recommendedHorizon,
      expectedRate,
      suggestedSip,
      projectedCorpus,
      recommendedTermCover,
      allocationData: [
        { name: 'Equity Mutual Funds', value: equityPct, color: '#10b981' },
        { name: 'Debt / Liquid Funds', value: debtPct, color: '#0ea5e9' },
        { name: 'Gold / Hedge', value: goldPct, color: '#f59e0b' },
      ],
    };
  }, [ageGroup, monthlyIncome, monthlySavings, riskProfile, hasTermCover, hasEmergencyFund]);

  return (
    <div className="space-y-10 animate-fadeIn">
      <div className="text-center sm:text-left space-y-2 border-b border-slate-200/70 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-1">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>2-Minute Financial Checkup</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Portfolio Health Score &amp; Asset Allocation Quiz
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl">
          Answer 4 quick questions about your age, savings rate, protection, and risk comfort to get an illustrative Equity/Debt/Gold split and SIP target.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 fintech-card p-6 sm:p-8 space-y-6 bg-white shadow-fintech border border-slate-200/90 rounded-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">1. Your Financial Profile</h2>
            <button
              type="button"
              onClick={() => {
                setAgeGroup('26-35');
                setMonthlyIncome(100000);
                setMonthlySavings(20000);
                setRiskProfile('balanced');
                setHasTermCover(true);
                setHasEmergencyFund(true);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-emerald-700 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Age Bracket</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['18-25', '26-35', '36-49', '50+'].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setAgeGroup(grp)}
                  className={`py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    ageGroup === grp ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {grp} Years
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="quiz-income" className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                Monthly Take-Home Income (₹)
              </label>
              <input
                id="quiz-income"
                type="number"
                step="5000"
                min="10000"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Math.max(10000, Number(e.target.value) || 0))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 tabular-nums"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="quiz-savings" className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                Monthly Investable Surplus (₹)
              </label>
              <input
                id="quiz-savings"
                type="number"
                step="1000"
                min="1000"
                value={monthlySavings}
                onChange={(e) => setMonthlySavings(Math.max(500, Number(e.target.value) || 0))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 tabular-nums"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Risk Comfort During Market Dips</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'conservative', label: 'Conservative', desc: 'Prefer low volatility' },
                { id: 'balanced', label: 'Balanced', desc: 'Ok with 10–15% dips' },
                { id: 'growth', label: 'Aggressive Growth', desc: 'Long-term wealth focus' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRiskProfile(opt.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    riskProfile === opt.id
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xs font-bold block">{opt.label}</span>
                  <span className="text-[11px] text-slate-500">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-semibold text-slate-800">
              <input
                type="checkbox"
                checked={hasEmergencyFund}
                onChange={(e) => setHasEmergencyFund(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
              <span>I have a 6-month Emergency Fund</span>
            </label>
            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-semibold text-slate-800">
              <input
                type="checkbox"
                checked={hasTermCover}
                onChange={(e) => setHasTermCover(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
              <span>I have adequate Term Life Insurance</span>
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="fintech-card p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-2xl shadow-fintech border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Portfolio Health Score
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 tabular-nums">
                Savings Rate: {analysis.savingsRate}%
              </span>
            </div>

            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-4xl sm:text-5xl font-extrabold text-white">{analysis.score}</span>
              <span className="text-lg text-slate-400 font-semibold">/ 100</span>
            </div>

            <div className="w-full h-2.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${analysis.score}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-700/70 text-xs tabular-nums">
              <div>
                <span className="text-slate-400 block">Suggested Monthly SIP</span>
                <span className="text-base font-bold text-emerald-400">{formatINR(analysis.suggestedSip)}/mo</span>
              </div>
              <div>
                <span className="text-slate-400 block">{analysis.recommendedHorizon}-Yr Est. Corpus</span>
                <span className="text-base font-bold text-white">{formatCompactINR(analysis.projectedCorpus)}</span>
              </div>
            </div>
          </div>

          <div className="fintech-card p-5 bg-white border border-slate-200/90 rounded-2xl shadow-fintech space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Illustrative Asset Allocation Split</h3>
            <div className="h-48 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analysis.allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={76}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {analysis.allocationData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => `${val}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px] text-center font-semibold">
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-900">Equity {analysis.equityPct}%</div>
              <div className="p-2 rounded-lg bg-sky-50 text-sky-900">Debt {analysis.debtPct}%</div>
              <div className="p-2 rounded-lg bg-amber-50 text-amber-900">Gold {analysis.goldPct}%</div>
            </div>

            <div className="space-y-1.5 pt-2 text-xs text-slate-600">
              {!hasEmergencyFund && (
                <p className="flex items-start gap-1.5 text-amber-700 font-medium">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Priority 1: Build a 6-month liquid emergency fund before aggressive equity SIPs.</span>
                </p>
              )}
              {!hasTermCover && (
                <p className="flex items-start gap-1.5 text-amber-700 font-medium">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Priority 2: Consider ~{formatCompactINR(analysis.recommendedTermCover)} term cover to protect dependents.</span>
                </p>
              )}
              {hasEmergencyFund && hasTermCover && (
                <p className="flex items-start gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Strong protection base! Focus on automated monthly SIPs with annual step-ups.</span>
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              {onLaunchSip && (
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('quiz_launch_sip', { sip: analysis.suggestedSip, yrs: analysis.recommendedHorizon });
                    onLaunchSip({
                      sip: analysis.suggestedSip,
                      yrs: analysis.recommendedHorizon,
                      r: analysis.expectedRate,
                    });
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Simulate in SIP Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                Save / Request Plan
              </button>
            </div>
          </div>
        </div>
      </div>

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        calculatorType="Portfolio Health Quiz"
        investmentOrLoanAmount={`Suggested SIP: ${formatINR(analysis.suggestedSip)}/mo`}
        tenure={`${analysis.recommendedHorizon} Years`}
        rate={`Score: ${analysis.score}/100 (${analysis.equityPct}/${analysis.debtPct}/${analysis.goldPct})`}
        projectedResult={`Est. Corpus: ${formatCompactINR(analysis.projectedCorpus)}`}
      />

      <CalculatorSeoGuide tabId="quiz" />
    </div>
  );
}
