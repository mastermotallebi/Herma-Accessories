export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  goldAccent: string;
  powderBlue: string;
  powderBlueSoft: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'herma',
  persianName: 'هِرما اکسسوری',
  latinName: 'HERMA',
  domainTitle: 'زیورآلات و اکسسوری‌های خاص زنانه و دخترانه',
  slogan: 'ظرافتِ ماندگار، به سبکِ خودت',
  description:
    'پیش‌نمایش فروشگاه اینترنتی هِرما اکسسوری برای نمایش زیورآلات ظریف، گردنبند و گوشواره‌های مرواریدی، دستبند، انگشتر و اکسسوری‌های ترند استایل روزمره و مجلسی.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها و شرایط خرید نمونهاند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/779865068_18118366942831796_7566723885098362304_n_db7b5e0b.jpg`,
  palette: {
    primary: '#5d769e',
    primaryHover: '#4a628a',
    primarySoft: 'rgba(184, 196, 216, 0.28)',
    secondary: '#967238',
    goldAccent: '#c9a66b',
    powderBlue: '#b8c4d8',
    powderBlueSoft: '#dce4f0',
    background: '#fcfaf7',
    surface: '#ffffff',
    surfaceAlt: '#f4efe7',
    text: '#232c3d',
    muted: '#5f6b7d',
    border: '#e6dfd4',
    dark: '#c4d0e3',
    darkElevated: '#dbe3f0',
  },
  searchKeywords: [
    'گردنبند مروارید',
    'گوشواره حلقه‌ای',
    'دستبند چارم',
    'ست انگشتر',
    'کلیپس مرواریدی',
    'پکیج هدیه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-gold-accent', palette.goldAccent);
  root.style.setProperty('--brand-powder-blue', palette.powderBlue);
  root.style.setProperty('--brand-powder-blue-soft', palette.powderBlueSoft);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
