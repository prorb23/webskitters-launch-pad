export type CampaignTrackId = 'd2c-shopify-cro' | 'iot-mobile-cloud' | 'uk-saas-seo';

export interface GrowthLevers {
  monthlySpendUsd: number;
  croUpliftPct: number;
  seoVelocityPagesPerMo: number;
  retentionAutomationOn: boolean;
}

export interface ClientCampaignTrack {
  id: CampaignTrackId;
  shortLabel: string;
  title: string;
  stackLabel: string;
  baseCpcUsd: number;
  baseCvrPct: number;
  avgOrderValueUsd: number;
  defaultLevers: GrowthLevers;
}

export interface MonthlyProjectionPoint {
  month: number;
  label: string;
  organicTraffic: number;
  monthlyRevenueUsd: number;
}

export interface GrowthForecast {
  monthlyPaidClicks: number;
  month6OrganicSessions: number;
  effectiveCvrPct: number;
  monthlyConversions: number;
  blendedCacUsd: number;
  month6RevenueUsd: number;
  annualizedRevenueUsd: number;
  roasX: number;
  trajectory: MonthlyProjectionPoint[];
}
