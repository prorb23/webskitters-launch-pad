import type {
  ClientCampaignTrack,
  GrowthForecast,
  GrowthLevers,
  MonthlyProjectionPoint,
} from './types';

/**
 * Computes 6-month compounding organic + paid funnel growth, blended CAC,
 * ROAS, and annualized revenue impact from Web/CRO/SEO levers.
 */
export function evaluateGrowthForecast(
  track: ClientCampaignTrack,
  levers: GrowthLevers
): GrowthForecast {
  const monthlyPaidClicks = Math.round(levers.monthlySpendUsd / track.baseCpcUsd);
  const effectiveCvrPct = Number(
    (track.baseCvrPct * (1 + levers.croUpliftPct / 100)).toFixed(2)
  );
  const retentionMultiplier = levers.retentionAutomationOn ? 1.22 : 1.0;

  const trajectory: MonthlyProjectionPoint[] = [];
  let cumulativeAnnualRev = 0;

  for (let m = 1; m <= 6; m += 1) {
    // Compounding organic sessions from programmatic SEO velocity
    const organicTraffic = Math.round(
      1400 + levers.seoVelocityPagesPerMo * 185 * Math.pow(m, 1.35)
    );
    const totalVisits = monthlyPaidClicks + organicTraffic;
    const conv = totalVisits * (effectiveCvrPct / 100);
    const rev = Math.round(conv * track.avgOrderValueUsd * retentionMultiplier);
    cumulativeAnnualRev += rev * 2; // extrapolate 6m -> 12m run-rate

    trajectory.push({
      month: m,
      label: `M${m}`,
      organicTraffic,
      monthlyRevenueUsd: rev,
    });
  }

  const m6 = trajectory[trajectory.length - 1];
  const month6OrganicSessions = m6.organicTraffic;
  const month6RevenueUsd = m6.monthlyRevenueUsd;
  const monthlyConversions = Math.round(
    (monthlyPaidClicks + month6OrganicSessions) * (effectiveCvrPct / 100)
  );
  const blendedCacUsd =
    monthlyConversions > 0
      ? Number((levers.monthlySpendUsd / monthlyConversions).toFixed(1))
      : 0;
  const roasX =
    levers.monthlySpendUsd > 0
      ? Number((month6RevenueUsd / levers.monthlySpendUsd).toFixed(1))
      : 0;

  return {
    monthlyPaidClicks,
    month6OrganicSessions,
    effectiveCvrPct,
    monthlyConversions,
    blendedCacUsd,
    month6RevenueUsd,
    annualizedRevenueUsd: cumulativeAnnualRev,
    roasX,
    trajectory,
  };
}
