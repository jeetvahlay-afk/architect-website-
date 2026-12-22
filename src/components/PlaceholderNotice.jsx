import { Info } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig.js';

export function PlaceholderNotice({
  message = SITE_CONFIG.contentNotice,
  tone = 'light',
}) {
  const styles =
    tone === 'light'
      ? 'border-[#231F1B]/12 bg-[#EFEBE3] text-[#524B43]'
      : 'border-[#FAF8F4]/12 bg-[#0D0C0B] text-[#B8B0A4]';

  return (
    <aside
      aria-label="Edition notice"
      className={`border px-4 py-2.5 text-xs leading-relaxed flex items-start gap-2.5 ${styles}`}
    >
      <Info
        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${tone === 'light' ? 'text-[#8C6B4A]' : 'text-[#C69E73]'}`}
        aria-hidden="true"
      />
      <p>{message}</p>
    </aside>
  );
}
