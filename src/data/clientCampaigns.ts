import type { ClientCampaignTrack } from '../engine/types';

export const CLIENT_CAMPAIGN_TRACKS: ClientCampaignTrack[] = [
  {
    id: 'd2c-shopify-cro',
    shortLabel: 'D2C Storefront + CRO',
    title: 'UK / US Headless Shopify Storefront & Checkout CRO',
    stackLabel: 'Shopify Hydrogen · React · Klaviyo',
    baseCpcUsd: 1.15,
    baseCvrPct: 2.2,
    avgOrderValueUsd: 95,
    defaultLevers: {
      monthlySpendUsd: 4500,
      croUpliftPct: 28,
      seoVelocityPagesPerMo: 12,
      retentionAutomationOn: true,
    },
  },
  {
    id: 'iot-mobile-cloud',
    shortLabel: 'IoT Mobile + Cloud',
    title: 'Smart-Home IoT Companion App & Subscription Portal',
    stackLabel: 'Flutter · AWS IoT Core · Node.js',
    baseCpcUsd: 1.6,
    baseCvrPct: 1.8,
    avgOrderValueUsd: 180,
    defaultLevers: {
      monthlySpendUsd: 6000,
      croUpliftPct: 22,
      seoVelocityPagesPerMo: 8,
      retentionAutomationOn: true,
    },
  },
  {
    id: 'uk-saas-seo',
    shortLabel: 'UK SaaS SEO Engine',
    title: 'B2B SaaS Programmatic SEO & Demo Pipeline Accelerator',
    stackLabel: 'Next.js · HubSpot · Technical SEO',
    baseCpcUsd: 2.8,
    baseCvrPct: 2.6,
    avgOrderValueUsd: 420,
    defaultLevers: {
      monthlySpendUsd: 5500,
      croUpliftPct: 30,
      seoVelocityPagesPerMo: 20,
      retentionAutomationOn: false,
    },
  },
];
