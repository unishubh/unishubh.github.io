import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import {
  TrendingUp,
  Wallet,
  ArrowUpRight,
  Award,
  PieChart as PieIcon,
  BarChart2,
  Shield,
  Flame,
} from 'lucide-react';
import { formatINR, formatCompactINR } from '../utils/formatters';

export default function CalculatorResults({
  totalInvested,
  estimatedReturns,
  maturityValue,
  years = 0,
  expectedReturnRate = 12,
  yearlySeries = null,
  adjustInflation = false,
  onToggleInflation = null,
  inflationRate = 6,
}) {
  const [chartTab, setChartTab] = useState('donut'); // 'donut' | 'growth'
  const [showTaxDetails, setShowTaxDetails] = useState(false);

  const investedPct = maturityValue > 0 ? Math.round((totalInvested / maturityValue) * 100) : 0;
  const returnsPct = maturityValue > 0 ? 100 - investedPct : 0;
  const wealthMultiplier = totalInvested > 0 ? (maturityValue / totalInvested).toFixed(2) : '1.00';

  const inflationFactor = years > 0 ? Math.pow(1 + inflationRate / 100, years) : 1;
  const realMaturityValue = maturityValue / inflationFactor;

  // Illustrative post-tax (Equity LTCG 12.5% above ₹1.25L annual exemption) & Direct vs Regular (~0.8% fee drag)
  const taxableLtcgGain = Math.max(0, estimatedReturns - 125000);
  const estLtcgTax = years >= 1 ? taxableLtcgGain * 0.125 : estimatedReturns * 0.2;
  const postTaxMaturity = Math.max(totalInvested, maturityValue - estLtcgTax);
  const regularPlanLossEst =
    years > 0 && expectedReturnRate > 0.8
      ? Math.max(0, maturityValue * (1 - Math.pow((1 + (expectedReturnRate - 0.8) / 100) / (1 + expectedReturnRate / 100), years * 0.6)))
      : 0;

  const chartData = [
    { name: 'Invested Amount', value: Math.round(totalInvested), color: '#334155' },
    { name: 'Est. Returns', value: Math.round(estimatedReturns), color: '#10b981' },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const pct = maturityValue > 0 ? ((data.value / maturityValue) * 100).toFixed(1) : 0;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl border border-slate-700 text-xs space-y-1">
          <div className="flex items-center gap-2 font-medium">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: data.color }} />
            <span>{data.name}</span>
          </div>
          <p className="text-base font-bold text-white tracking-tight tabular-nums">{formatINR(data.value)}</p>
          <p className="text-slate-400">{pct}% of total maturity value</p>
        </div>
      );
    }
    return null;
  };

  const CustomAreaTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl border border-slate-700 text-xs space-y-1 tabular-nums">
          <p className="font-bold text-slate-300 border-b border-slate-800 pb-1">Year {label}</p>
          <div className="flex justify-between gap-4">
            <span className="text-emerald-400">Corpus:</span>
            <span className="font-bold">{formatINR(payload[0]?.value || 0)}</span>
          </div>
          {payload[1] && (
            <div className="flex justify-between gap-4">
              <span className="text-slate-300">Invested:</span>
              <span className="font-semibold">{formatINR(payload[1]?.value || 0)}</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-5">
      {/* Prominent Maturity Value Card */}
      <div className="fintech-card relative overflow-hidden p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-2xl shadow-fintech border border-slate-800">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-6 bottom-4 text-emerald-500/10 pointer-events-none">
          <TrendingUp className="w-32 h-32" />
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              Total Wealth / Maturity Value
            </span>
            <span className="text-xs font-semibold text-slate-300 tabular-nums">
              {wealthMultiplier}x Growth
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white tabular-nums">
              {formatINR(adjustInflation ? realMaturityValue : maturityValue)}
            </div>
            <div className="text-sm font-medium text-emerald-400 flex flex-wrap items-center gap-1.5 tabular-nums">
              <span>
                Approx. {formatCompactINR(adjustInflation ? realMaturityValue : maturityValue)}
              </span>
              <span className="text-slate-300 text-xs font-normal">
                {adjustInflation
                  ? `in today's purchasing power (${inflationRate}% inflation)`
                  : 'at expected compounding rate'}
              </span>
            </div>
          </div>

          {/* Inflation & Post-Tax quick controls */}
          {years > 0 && (
            <div className="pt-2 border-t border-slate-700/70 flex flex-wrap items-center justify-between gap-2 text-xs">
              {onToggleInflation && (
                <button
                  type="button"
                  onClick={() => onToggleInflation(!adjustInflation)}
                  className={`no-print inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                    adjustInflation
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>
                    {adjustInflation
                      ? `Showing Real Value (${inflationRate}% Inf.)`
                      : `Adjust for ${inflationRate}% Inflation`}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowTaxDetails(!showTaxDetails)}
                className="no-print inline-flex items-center gap-1 text-slate-300 hover:text-white underline cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>{showTaxDetails ? 'Hide Tax & Fee Est.' : 'Tax & Direct Plan Est.'}</span>
              </button>
            </div>
          )}

          {showTaxDetails && years > 0 && (
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-700/80 text-xs space-y-1.5 text-slate-300 tabular-nums">
              {adjustInflation && (
                <div className="flex justify-between">
                  <span>Nominal Future Value:</span>
                  <span className="font-semibold text-white">{formatCompactINR(maturityValue)}</span>
                </div>
              )}
              {!adjustInflation && (
                <div className="flex justify-between">
                  <span>Today&apos;s Purchasing Power ({inflationRate}% inf.):</span>
                  <span className="font-semibold text-amber-300">{formatCompactINR(realMaturityValue)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Post-Tax Est. (Equity {years >= 1 ? '12.5% LTCG > ₹1.25L' : '20% STCG'}):</span>
                <span className="font-semibold text-emerald-300">{formatCompactINR(postTaxMaturity)}</span>
              </div>
              {regularPlanLossEst > 1000 && (
                <div className="flex justify-between">
                  <span>Direct vs Regular (~0.8% TER saved):</span>
                  <span className="font-semibold text-sky-300">+{formatCompactINR(regularPlanLossEst)}</span>
                </div>
              )}
              <p className="text-[10px] text-slate-400 pt-0.5">
                *Illustrative estimates only; actual tax depends on holding dates &amp; fund category.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Two Metric Cards: Invested vs Returns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 tabular-nums">
        <div className="fintech-card p-5 bg-white border border-slate-200/90 rounded-2xl shadow-fintech-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5 text-slate-500" />
              Invested Amount
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
              {investedPct}%
            </span>
          </div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">
            {formatINR(totalInvested)}
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            {formatCompactINR(totalInvested)} principal
          </p>
        </div>

        <div className="fintech-card p-5 bg-white border border-emerald-200/70 rounded-2xl shadow-fintech-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50 rounded-bl-full pointer-events-none" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
              <ArrowUpRight className="w-4 h-4 text-emerald-600" />
              Est. Returns
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
              +{returnsPct}%
            </span>
          </div>
          <div className="text-2xl font-bold text-emerald-800 tracking-tight">
            {formatINR(estimatedReturns)}
          </div>
          <p className="text-xs text-emerald-700 mt-1 font-semibold">
            {formatCompactINR(estimatedReturns)} wealth created
          </p>
        </div>
      </div>

      {/* Interactive Chart Container (Donut + Optional Growth Curve) */}
      <div className="fintech-card p-6 bg-white border border-slate-200/90 rounded-2xl shadow-fintech">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-2 gap-2">
          <div className="flex items-center gap-2">
            {chartTab === 'donut' ? (
              <PieIcon className="w-4 h-4 text-slate-600" />
            ) : (
              <BarChart2 className="w-4 h-4 text-emerald-600" />
            )}
            <h3 className="text-sm font-bold text-slate-900">
              {chartTab === 'donut' ? 'Investment Breakdown' : 'Year-by-Year Growth Curve'}
            </h3>
          </div>

          {yearlySeries && yearlySeries.length > 1 ? (
            <div className="no-print inline-flex bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setChartTab('donut')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  chartTab === 'donut' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Donut
              </button>
              <button
                type="button"
                onClick={() => setChartTab('growth')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  chartTab === 'growth' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Growth Chart
              </button>
            </div>
          ) : (
            <span className="text-xs font-medium text-slate-600">Principal vs Capital Gains</span>
          )}
        </div>

        {chartTab === 'donut' || !yearlySeries ? (
          <>
            <div className="relative h-64 sm:h-72 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                    animationDuration={500}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center tabular-nums">
                <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                  Total Value
                </span>
                <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                  {formatCompactINR(maturityValue)}
                </span>
                <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full mt-1 border border-emerald-100">
                  +{returnsPct}% Gain
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs tabular-nums">
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100">
                <span className="w-3 h-3 rounded-full bg-slate-700 shrink-0" />
                <div className="truncate">
                  <span className="font-semibold text-slate-700 block truncate">Invested</span>
                  <span className="text-slate-600 font-bold">{investedPct}% ({formatCompactINR(totalInvested)})</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <span className="w-3 h-3 rounded-full bg-emerald-500 shrink-0" />
                <div className="truncate">
                  <span className="font-semibold text-emerald-800 block truncate">Est. Returns</span>
                  <span className="text-emerald-800 font-bold">+{returnsPct}% ({formatCompactINR(estimatedReturns)})</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="h-64 sm:h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={yearlySeries} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="sipCorpusGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => `Y${v}`} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => formatCompactINR(v).replace('₹', '')} />
                <Tooltip content={<CustomAreaTooltip />} />
                <Area type="monotone" dataKey="corpus" stroke="#10b981" strokeWidth={2.5} fill="url(#sipCorpusGrad)" />
                <Area type="monotone" dataKey="invested" stroke="#475569" strokeWidth={1.8} strokeDasharray="4 4" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
