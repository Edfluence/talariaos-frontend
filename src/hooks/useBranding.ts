import { useAppSelector } from '@/redux/store';
import { normalizeBranding } from '@/utils/branding';

export const useBranding = (): TClientBranding | null => {
  const raw = useAppSelector((state) => state.branding.fetch.data?.branding);

  return normalizeBranding(raw);
};
