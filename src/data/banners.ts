import type { CategoryId } from './categories';

import heroHermaImg from '../assets/images/hero_herma_jewelry_1796546895008.jpg';
import pearlNecklaceImg from '../assets/images/product_pearl_necklace_1796546894763.jpg';
import sculptedEarringsImg from '../assets/images/product_sculpted_earrings_1796546895041.jpg';
import charmBraceletImg from '../assets/images/product_charm_bracelet_1796546895479.jpg';
import stackableRingsImg from '../assets/images/product_stackable_rings_1796546894936.jpg';
import hairClawPearlImg from '../assets/images/product_hair_claw_pearl_1796546896757.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-herma-collection',
    eyebrow: 'کالکشن ویژه هِرما اکسسوری',
    title: 'درخشش ظریفِ مروارید و طلا',
    subtitle: 'گردنبندهای لایه‌ای، گوشواره‌های مجسمه‌وار و اکسسوری‌های خاص برای استایل روزمره و مجلسی',
    ctaLabel: 'مشاهده گردنبند Lunaria',
    targetProductId: 'herma-pearl-layered-necklace',
    image: heroHermaImg,
    gradientBg: 'from-[#4f658a] via-[#6780a8] to-[#9ab0d1]',
  },
  {
    id: 'slide-earrings-aura',
    eyebrow: 'اکسسوری‌های ترند زنانه و دخترانه',
    title: 'گوشواره‌های حلقه‌ای Aura',
    subtitle: 'ترکیب حلقه پیچ‌دار شامپاینی با آویز مروارید طبیعی و وزن سبک برای استفاده تمام‌روز',
    ctaLabel: 'بررسی گوشواره Aura',
    targetProductId: 'herma-sculpted-hoop-earrings',
    image: sculptedEarringsImg,
    gradientBg: 'from-[#566d94] via-[#6f87ae] to-[#b8c4d8]',
  },
  {
    id: 'slide-hair-gift',
    eyebrow: 'تکمیل‌کننده استایل و هدیه‌های شیک',
    title: 'اکسسوری مو و باکس‌های هدیه',
    subtitle: 'کلیپس‌های مرواریدی، اسکرانچی ساتن ابریشمی و بسته‌بندی‌های آبی پودری آماده هدیه‌دادن',
    ctaLabel: 'مشاهده اکسسوری مو و هدیه',
    targetCategory: 'hair-gift',
    image: hairClawPearlImg,
    gradientBg: 'from-[#5c7296] via-[#748bb0] to-[#c7b38b]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-necklaces',
    tag: 'ظرافت کلاسیک',
    title: 'گردنبند و آویز',
    subtitle: 'زنجیرهای دولایه و مرواریدی',
    categoryId: 'necklaces',
    image: pearlNecklaceImg,
    surfaceGradient: 'from-[#dfe7f3] via-[#d2dced] to-[#c4d0e3]',
  },
  {
    id: 'quad-earrings',
    tag: 'استایل مدرن',
    title: 'گوشواره و ایرکاف',
    subtitle: 'طرح‌های حلقه‌ای و میخی',
    categoryId: 'earrings',
    image: sculptedEarringsImg,
    surfaceGradient: 'from-[#f4ede2] via-[#ebe1d0] to-[#dfd1bb]',
  },
  {
    id: 'quad-bracelets',
    tag: 'جزئیات ظریف',
    title: 'دستبند و النگو',
    subtitle: 'چارم‌های طبیعت و النگو باز',
    categoryId: 'bracelets',
    image: charmBraceletImg,
    surfaceGradient: 'from-[#e5ebf5] via-[#d7e1ef] to-[#c6d3e6]',
  },
  {
    id: 'quad-hair-gift',
    tag: 'انتخاب هدیه',
    title: 'اکسسوری مو و هدیه',
    subtitle: 'کلیپس مرواریدی و ساتن',
    categoryId: 'hair-gift',
    image: hairClawPearlImg,
    surfaceGradient: 'from-[#efe8dd] via-[#e4d9c7] to-[#d6e0ee]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-lunaria', name: 'Lunaria', subtitle: 'کالکشن مروارید آب‌شیرین' },
  { id: 'c-aura', name: 'Aura', subtitle: 'گوشواره‌های مجسمه‌وار' },
  { id: 'c-flora', name: 'Flora', subtitle: 'دستبندهای چارم و طبیعت' },
  { id: 'c-eclat', name: 'Éclat', subtitle: 'ست انگشترهای لایه‌ای' },
  { id: 'c-pearl-grace', name: 'Pearl Grace', subtitle: 'کلیپس و اکسسوری مو' },
  { id: 'c-atelier', name: 'Atelier', subtitle: 'طراحی مینیمال روزمره' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-nocturne', name: 'Nocturne', subtitle: 'چوکر و استایل مجلسی' },
  { id: 'c-serenity', name: 'Serenity', subtitle: 'ترکیب آبی پودری و طلایی' },
  { id: 'c-muse', name: 'Muse', subtitle: 'ست ایرکاف بدون پیرسینگ' },
  { id: 'c-steel-316', name: '316L Steel', subtitle: 'استیل ضدحساسیت نمونه' },
  { id: 'c-silk-satin', name: 'Silk & Satin', subtitle: 'اسکرانچی و روبان لطیف' },
  { id: 'c-herma-gift', name: 'Herma Gift', subtitle: 'باکس و کارت هدیه اختصاصی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-necklaces',
    title: 'گردنبندهای لایه‌ای و مرواریدی',
    subtitle: 'هماهنگ برای شومیزهای روزمره تا استایل مجلسی',
    categoryId: 'necklaces',
    image: pearlNecklaceImg,
  },
  {
    id: 'spot-rings',
    title: 'ست‌های انگشتر ظریف و مدرن',
    subtitle: 'چیدمان چندتایی با مروارید و تراش نگین',
    categoryId: 'rings',
    image: stackableRingsImg,
  },
];
