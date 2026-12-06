import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 border ${
            compact ? 'w-8 h-8' : 'w-10 h-10'
          } ${isLightText ? 'border-white/20 bg-[#f6f1ea]' : 'border-[var(--brand-border)] bg-[#f6f1ea]'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-xl shrink-0 font-serif font-bold ${
            compact ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-base'
          } bg-[#b8c4d8] text-[#8c6a32]`}
          aria-hidden="true"
        >
          H
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-base lg:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.22em] mt-1 ${
              isLightText ? 'text-[#d8c49a]' : 'text-[var(--brand-secondary)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
