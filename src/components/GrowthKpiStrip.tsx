import React from 'react';
import type { GrowthForecast } from '../engine/types';

interface GrowthKpiStripProps {
  forecast: GrowthForecast;
}

export const GrowthKpiStrip: React.FC<GrowthKpiStripProps> = ({ forecast }) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Month-6 Revenue Run-Rate
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
          ${forecast.month6RevenueUsd.toLocaleString('en-US')}
          <span className="text-xs font-normal text-neutral-500 dark:text-[#888888]">
            /mo
          </span>
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          12-mo projected: ${forecast.annualizedRevenueUsd.toLocaleString('en-US')}
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Blended ROAS
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-[#0070F3]">
          {forecast.roasX.toFixed(1)}×
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          Blended CAC: ${forecast.blendedCacUsd.toFixed(1)}
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Month-6 Organic Sessions
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          {forecast.month6OrganicSessions.toLocaleString('en-US')}
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          +{forecast.monthlyPaidClicks.toLocaleString('en-US')} paid clicks/mo
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Effective Conversion Rate
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          {forecast.effectiveCvrPct}%
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          ~{forecast.monthlyConversions.toLocaleString('en-US')} conversions/mo
        </div>
      </div>
    </section>
  );
};
