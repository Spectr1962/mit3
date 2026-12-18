export const SITE_PRESETS = {
  landing: { name: "Landing", features: ["seo", "lead-form"], scale: "single" },
  services: { name: "Услуги", features: ["catalog", "lead-form", "crm", "hub"], scale: "single" },
  corporate: { name: "Корпоративный", features: ["cms", "seo", "a11y"], scale: "single" },
  portal: { name: "Портал", features: ["cms", "search", "personal"], scale: "replicas" },
  store: { name: "Магазин", features: ["catalog", "cart", "payments"], scale: "replicas" },
  ecommerce: { name: "E-commerce", features: ["catalog", "cart", "payments", "crm"], scale: "cluster" },
} as const;

export type SitePreset = keyof typeof SITE_PRESETS;
export type SiteFeature = (typeof SITE_PRESETS)[SitePreset]["features"][number];

const requestedPreset = process.env.NEXT_PUBLIC_SITE_PRESET;
const activePresetName: SitePreset =
  requestedPreset && requestedPreset in SITE_PRESETS
    ? (requestedPreset as SitePreset)
    : "services";

export const ACTIVE_PRESET = {
  key: activePresetName,
  ...SITE_PRESETS[activePresetName],
};

const activeFeatures: readonly SiteFeature[] = ACTIVE_PRESET.features;

export function isFeatureEnabled(feature: SiteFeature): boolean {
  return activeFeatures.includes(feature);
}

export const SCALE_TIERS = {
  single: { replicas: 1, postgres: "managed", redis: false, description: "1 VPS" },
  replicas: { replicas: 2, postgres: "managed", redis: true, description: "Несколько реплик" },
  cluster: { replicas: 4, postgres: "managed-ha", redis: true, description: "Кластер реплик" },
} as const;

export type ScaleTier = keyof typeof SCALE_TIERS;
