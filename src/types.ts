/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VideoProject {
  id: string;
  title: string;
  metric: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: string;
  category: "Retention" | "Cinematic" | "CTR Hook" | "Commercial";
  averageWatchTime: string;
}

export interface SkillItem {
  id: string;
  name: string;
  percentage: number;
  description: string;
  iconName: string;
}

export interface ReachMetric {
  id: string;
  partnerName: string;
  reachLabel: string;
  growthPct: string;
  impactVerdict: string;
}

export interface PricingPackage {
  id: string;
  title: string;
  price: string;
  features: string[];
  description: string;
  badgeLabel?: string;
  primaryActionLabel: string;
}

export interface CreativeBrief {
  name: string;
  email: string;
  projectScale: "Starter Spark" | "Retention Domination" | "Cinematic Mastery";
  duration: string;
  description: string;
}
