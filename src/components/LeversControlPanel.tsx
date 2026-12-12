import React from 'react';
import type { GrowthLevers } from '../engine/types';

interface LeversControlPanelProps {
  levers: GrowthLevers;
  onChange: (next: GrowthLevers) => void;
}

export const LeversControlPanel: React.FC<LeversControlPanelProps> = ({
  levers,
  onChange,
}) => {
  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Growth &amp; CRO Levers
        </h2>
        <span className="text-[11px] font-mono text-neutral-500 dark:text-[#888888]">
          6-Month Compounding Model
        </span>
      </div>

      <div className="space-y-3.5">
        <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-neutral-600 dark:text-[#888888]">Monthly Paid Media Spend</span>
            <span className="font-mono tabular-nums font-semibold text-neutral-900 dark:text-white">
              ${levers.monthlySpendUsd.toLocaleString('en-US')}/mo
            </span>
          </div>
          <input
            type="range"
            min={1500}
            max={15000}
            step={500}
            value={levers.monthlySpendUsd}
            onChange={(e) =>
              onChange({ ...levers, monthlySpendUsd: Number(e.target.value) })
            }
            aria-label="Monthly paid media spend"
            className="w-full h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 appearance-none cursor-pointer accent-[#0070F3]"
          />
        </div>

        <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-neutral-600 dark:text-[#888888]">UX &amp; Speed CRO Uplift</span>
            <span className="font-mono tabular-nums font-semibold text-emerald-600 dark:text-emerald-400">
              +{levers.croUpliftPct}% CVR
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={60}
            step={2}
            value={levers.croUpliftPct}
            onChange={(e) =>
              onChange({ ...levers, croUpliftPct: Number(e.target.value) })
            }
            aria-label="CRO uplift percentage"
            className="w-full h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 appearance-none cursor-pointer accent-[#0070F3]"
          />
        </div>

        <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-neutral-600 dark:text-[#888888]">SEO Landing Pages / Month</span>
            <span className="font-mono tabular-nums font-semibold text-neutral-900 dark:text-white">
              {levers.seoVelocityPagesPerMo} pages/mo
            </span>
          </div>
          <input
            type="range"
            min={2}
            max={35}
            step={1}
            value={levers.seoVelocityPagesPerMo}
            onChange={(e) =>
              onChange({
                ...levers,
                seoVelocityPagesPerMo: Number(e.target.value),
              })
            }
            aria-label="SEO pages per month"
            className="w-full h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 appearance-none cursor-pointer accent-[#0070F3]"
          />
        </div>

        <button
          type="button"
          onClick={() =>
            onChange({
              ...levers,
              retentionAutomationOn: !levers.retentionAutomationOn,
            })
          }
          className={`w-full rounded-md border px-3 py-2 text-xs font-mono font-medium transition-colors ${
            levers.retentionAutomationOn
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-black text-neutral-600 dark:text-[#888888]'
          }`}
        >
          Email / WhatsApp Retention Automation:{' '}
          {levers.retentionAutomationOn ? 'ON (+22% LTV)' : 'OFF'}
        </button>
      </div>
    </section>
  );
};
