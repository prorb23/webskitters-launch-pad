import { describe, expect, it } from 'vitest';
import { CLIENT_CAMPAIGN_TRACKS } from '../../data/clientCampaigns';
import { evaluateGrowthForecast } from '../growthEngine';

describe('evaluateGrowthForecast', () => {
  const defaultTrack = CLIENT_CAMPAIGN_TRACKS[0];

  it('produces a 6-month trajectory with monotonically increasing organic traffic and positive revenue', () => {
    const forecast = evaluateGrowthForecast(defaultTrack, defaultTrack.defaultLevers);

    expect(forecast.trajectory).toHaveLength(6);
    expect(forecast.roasX).toBeGreaterThan(0);
    expect(forecast.blendedCacUsd).toBeGreaterThan(0);
    expect(forecast.month6RevenueUsd).toBeGreaterThan(0);
    expect(forecast.annualizedRevenueUsd).toBeGreaterThan(forecast.month6RevenueUsd);

    for (let i = 1; i < forecast.trajectory.length; i += 1) {
      expect(forecast.trajectory[i].month).toBe(i + 1);
      expect(forecast.trajectory[i].organicTraffic).toBeGreaterThan(
        forecast.trajectory[i - 1].organicTraffic,
      );
      expect(forecast.trajectory[i].monthlyRevenueUsd).toBeGreaterThan(0);
    }
  });

  it('applies a 1.22x revenue uplift when retention automation is enabled', () => {
    const withRetention = evaluateGrowthForecast(defaultTrack, {
      ...defaultTrack.defaultLevers,
      retentionAutomationOn: true,
    });
    const withoutRetention = evaluateGrowthForecast(defaultTrack, {
      ...defaultTrack.defaultLevers,
      retentionAutomationOn: false,
    });

    expect(withRetention.month6RevenueUsd).toBeGreaterThan(withoutRetention.month6RevenueUsd);
    const ratio = withRetention.month6RevenueUsd / withoutRetention.month6RevenueUsd;
    expect(ratio).toBeCloseTo(1.22, 1);
  });

  it('increases effective CVR and monthly conversions when CRO uplift increases', () => {
    const lowCro = evaluateGrowthForecast(defaultTrack, {
      ...defaultTrack.defaultLevers,
      croUpliftPct: 5,
    });
    const highCro = evaluateGrowthForecast(defaultTrack, {
      ...defaultTrack.defaultLevers,
      croUpliftPct: 45,
    });

    expect(highCro.effectiveCvrPct).toBeGreaterThan(lowCro.effectiveCvrPct);
    expect(highCro.monthlyConversions).toBeGreaterThan(lowCro.monthlyConversions);
  });
});
