import React, { useState } from 'react';
import { Calendar, Percent, RefreshCw, Sparkles, ChevronDown, Target } from 'lucide-react';
import SliderField from './SliderField';
import { formatCompactINR, trackEvent } from '../utils/formatters';

export default function CalculatorInputs({
  monthlyInvestment,
  setMonthlyInvestment,
  investmentPeriod,
  setInvestmentPeriod,
  expectedReturnRate,
  setExpectedReturnRate,
  lumpsumBoost = 0,
  setLumpsumBoost,
  stepUpPercent = 0,
  setStepUpPercent,
  onReset,
}) {
  const [showBoosters, setShowBoosters] = useState(
    Boolean(lumpsumBoost > 0 || stepUpPercent > 0)
  );

  const goalPresets = [
    { label: 'First ₹1 Crore', sip: 20000, years: 15, rate: 12, stepUp: 0, lumpsum: 0 },
    { label: 'Child Education', sip: 12000, years: 15, rate: 12, stepUp: 5, lumpsum: 100000 },
    { label: 'Retirement @ 60', sip: 15000, years: 25, rate: 12, stepUp: 10, lumpsum: 0 },
    { label: 'Starter Wealth', sip: 5000, years: 10, rate: 12, stepUp: 0, lumpsum: 0 },
  ];

  const applyGoalPreset = (preset) => {
    setMonthlyInvestment(preset.sip);
    setInvestmentPeriod(preset.years);
    setExpectedReturnRate(preset.rate);
    if (setStepUpPercent) setStepUpPercent(preset.stepUp);
    if (setLumpsumBoost) setLumpsumBoost(preset.lumpsum);
    if (preset.stepUp > 0 || preset.lumpsum > 0) setShowBoosters(true);
    trackEvent('preset_selected', { preset: preset.label, calculator: 'SIP' });
  };

  return (
    <div className="fintech-card p-6 sm:p-8 space-y-6 bg-white shadow-fintech border border-slate-200/90 rounded-2xl">
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            SIP Parameters
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Customize your monthly SIP, horizon, and optional step-up / lumpsum boosts
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-700 bg-slate-50 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-colors cursor-pointer"
          title="Reset to default values"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* 1-Click Life-Goal Presets */}
      <div className="no-print space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
          <Target className="w-3.5 h-3.5 text-emerald-600" />
          <span>1-Click Goal Presets</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {goalPresets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyGoalPreset(preset)}
              className="px-3 py-2 sm:py-1.5 text-xs font-semibold rounded-xl bg-emerald-50/70 text-emerald-800 border border-emerald-200/70 hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <SliderField
        id="monthly-investment"
        label="Monthly Investment"
        icon="₹"
        iconBgClass="bg-emerald-50 text-emerald-600"
        value={monthlyInvestment}
        onChange={setMonthlyInvestment}
        min={500}
        max={100000}
        step={500}
        prefix="₹"
        minLabel="₹500"
        midLabel={`${formatCompactINR(monthlyInvestment)} / mo`}
        maxLabel="₹1,00,000"
        presets={[1000, 2000, 5000, 10000, 25000]}
        formatPreset={(v) => `₹${v >= 1000 ? `${v / 1000}k` : v}`}
      />

      <SliderField
        id="investment-period"
        label="Investment Period"
        icon={<Calendar className="w-3.5 h-3.5" />}
        iconBgClass="bg-indigo-50 text-indigo-600"
        value={investmentPeriod}
        onChange={setInvestmentPeriod}
        min={1}
        max={35}
        step={1}
        suffix="Yrs"
        minLabel="1 Year"
        midLabel={`${investmentPeriod} Years (${investmentPeriod * 12} Installments)`}
        maxLabel="35 Years"
        presets={[3, 5, 10, 15, 20]}
        formatPreset={(v) => `${v} Years`}
        allowExceedMax={false}
      />

      <SliderField
        id="return-rate"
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
        midLabel={`${expectedReturnRate}% per annum`}
        maxLabel="30%"
        presets={[
          { label: '8% (Debt/Hybrid)', value: 8 },
          { label: '12% (Balanced Equity)', value: 12 },
          { label: '15% (High Growth)', value: 15 },
        ]}
        allowExceedMax={false}
      />

      {/* Optional SIP + Lumpsum Hybrid & Step-Up Booster */}
      {(setLumpsumBoost || setStepUpPercent) && (
        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setShowBoosters(!showBoosters)}
            aria-expanded={showBoosters}
            className="no-print w-full flex items-center justify-between py-2 text-left text-xs font-bold text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Optional: Add Existing Lumpsum or Annual Step-Up</span>
              {(lumpsumBoost > 0 || stepUpPercent > 0) && (
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800">
                  Active
                </span>
              )}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform ${
                showBoosters ? 'rotate-180 text-emerald-600' : ''
              }`}
            />
          </button>

          {showBoosters && (
            <div className="mt-4 space-y-6 bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70">
              {setLumpsumBoost && (
                <SliderField
                  id="lumpsum-boost"
                  label="Existing / Initial Lumpsum"
                  icon="₹"
                  iconBgClass="bg-blue-50 text-blue-600"
                  value={lumpsumBoost}
                  onChange={setLumpsumBoost}
                  min={0}
                  max={2500000}
                  step={10000}
                  prefix="₹"
                  minLabel="₹0"
                  midLabel={lumpsumBoost > 0 ? `${formatCompactINR(lumpsumBoost)} upfront` : 'None'}
                  maxLabel="₹25 Lakh"
                  presets={[0, 50000, 100000, 500000]}
                  formatPreset={(v) => (v === 0 ? '₹0' : formatCompactINR(v))}
                />
              )}

              {setStepUpPercent && (
                <SliderField
                  id="inline-step-up"
                  label="Annual SIP Step-Up"
                  icon="%"
                  iconBgClass="bg-purple-50 text-purple-600"
                  value={stepUpPercent}
                  onChange={setStepUpPercent}
                  min={0}
                  max={25}
                  step={1}
                  suffix="%"
                  minLabel="0% (Flat)"
                  midLabel={stepUpPercent > 0 ? `+${stepUpPercent}% increase every year` : 'Flat SIP'}
                  maxLabel="25%"
                  presets={[0, 5, 10, 15]}
                  formatPreset={(v) => `${v}%`}
                  allowExceedMax={false}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
