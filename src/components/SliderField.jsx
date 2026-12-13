import React, { useState, useEffect } from 'react';

export default function SliderField({
  id,
  label,
  icon,
  iconBgClass = 'bg-emerald-50 text-emerald-600',
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix = '',
  suffix = '',
  minLabel,
  midLabel,
  maxLabel,
  presets = [],
  formatPreset,
  allowExceedMax = true,
}) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const numericVal = Number(value) || 0;
  const clampedForSlider = Math.min(max, Math.max(min, numericVal));
  const progress = max > min ? ((clampedForSlider - min) / (max - min)) * 100 : 0;

  const commitDraft = (raw) => {
    if (raw === '' || raw === '-') {
      setDraft(String(min));
      onChange(min);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    const next = allowExceedMax ? Math.max(min, parsed) : Math.min(max, Math.max(min, parsed));
    setDraft(String(next));
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-slate-700 flex items-center gap-2">
          {icon && (
            <span className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 ${iconBgClass}`}>
              {icon}
            </span>
          )}
          <span>{label}</span>
        </label>

        <div className="relative flex items-center">
          {prefix && (
            <span className="absolute left-3 text-slate-400 font-semibold text-sm pointer-events-none">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="number"
            min={min}
            max={allowExceedMax ? undefined : max}
            step={step}
            value={draft}
            onChange={(e) => {
              const raw = e.target.value;
              setDraft(raw);
              const parsed = Number(raw);
              if (raw !== '' && Number.isFinite(parsed) && parsed >= min) {
                onChange(allowExceedMax ? parsed : Math.min(max, parsed));
              }
            }}
            onBlur={() => commitDraft(draft)}
            className={`w-36 py-1.5 text-right font-bold tabular-nums text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-base transition-all ${
              prefix ? 'pl-7' : 'pl-3'
            } ${suffix ? 'pr-9' : 'pr-3'}`}
          />
          {suffix && (
            <span className="absolute right-3 text-slate-400 font-medium text-xs pointer-events-none">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <div className="relative pt-1">
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={clampedForSlider}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            background: `linear-gradient(to right, #10b981 ${progress}%, #e2e8f0 ${progress}%)`,
          }}
          className="w-full h-2 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-600 mt-1 font-medium tabular-nums gap-2">
          <span>{minLabel ?? min}</span>
          {midLabel && <span className="text-emerald-800 font-semibold text-center">{midLabel}</span>}
          <span>{maxLabel ?? max}</span>
        </div>
      </div>

      {presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {presets.map((preset) => {
            const pVal = typeof preset === 'object' ? preset.value : preset;
            const pLabel = typeof preset === 'object' ? preset.label : formatPreset ? formatPreset(preset) : String(preset);
            const active = numericVal === pVal;
            return (
              <button
                key={pVal}
                type="button"
                onClick={() => onChange(pVal)}
                className={`px-3 py-2 sm:py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                {pLabel}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
