export const normalizeBranding = (value: unknown): TClientBranding | null => {
  if (!value || typeof value !== 'object') return null;

  const source = value as Record<string, unknown>;
  const branding: TClientBranding = {};

  if (typeof source.companyName === 'string') branding.companyName = source.companyName;
  if (typeof source.primaryColor === 'string') branding.primaryColor = source.primaryColor;
  if (typeof source.accentColor === 'string') branding.accentColor = source.accentColor;
  if (typeof source.logoUrl === 'string') branding.logoUrl = source.logoUrl;
  else if (source.logoUrl === null) branding.logoUrl = null;

  return branding;
};
