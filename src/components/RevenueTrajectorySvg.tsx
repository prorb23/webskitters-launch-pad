import React from 'react';
import type { MonthlyProjectionPoint } from '../engine/types';

interface RevenueTrajectorySvgProps {
  trajectory: MonthlyProjectionPoint[];
}

export const RevenueTrajectorySvg: React.FC<RevenueTrajectorySvgProps> = ({
  trajectory,
}) => {
  const width = 620;
  const height = 220;
  const padX = 48;
  const padY = 24;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  const maxRev = Math.max(1000, ...trajectory.map((t) => t.monthlyRevenueUsd));

  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          6-Month Compounding Revenue Trajectory ($)
        </h2>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-[#888888]">
          Organic + Paid Funnel
        </span>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-56 select-none"
          role="img"
          aria-label="6-month revenue trajectory bar chart"
        >
          {trajectory.map((pt, idx) => {
            const barW = usableW / trajectory.length - 16;
            const x = padX + idx * (usableW / trajectory.length) + 8;
            const barH = Math.max(6, (pt.monthlyRevenueUsd / maxRev) * usableH);
            const y = padY + (usableH - barH);

            return (
              <g key={pt.month}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={barH}
                  rx="4"
                  fill={idx === trajectory.length - 1 ? '#10B981' : '#0070F3'}
                  fillOpacity={idx === trajectory.length - 1 ? '0.9' : '0.75'}
                />
                <text
                  x={x + barW / 2}
                  y={y - 6}
                  textAnchor="middle"
                  fill="#888888"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  ${Math.round(pt.monthlyRevenueUsd / 1000)}k
                </text>
                <text
                  x={x + barW / 2}
                  y={height - 4}
                  textAnchor="middle"
                  fill="#888888"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-black/[0.06] dark:border-white/[0.06]">
        {trajectory.slice(3).map((pt) => (
          <div
            key={pt.month}
            className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-2"
          >
            <div className="text-[10px] font-mono text-neutral-500 dark:text-[#888888]">
              {pt.label} Organic
            </div>
            <div className="mt-0.5 text-xs font-mono font-semibold text-neutral-900 dark:text-white tabular-nums">
              {pt.organicTraffic.toLocaleString('en-US')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
