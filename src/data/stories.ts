import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'gem'
  | 'sparkles'
  | 'heart'
  | 'crown'
  | 'gift'
  | 'flower'
  | 'ribbon'
  | 'sun';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-pearl-necklace',
    title: 'گردنبند مروارید',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'درخشش دولایه با مروارید آب‌شیرین',
        caption: 'گردنبند Lunaria با زنجیر پلکانی طلایی شامپاینی، مناسب یقه گرد و شومیز.',
        accentLabel: 'کالکشن Lunaria',
        targetProductId: 'herma-pearl-layered-necklace',
        gradientClass: 'from-[#4f658a] via-[#6680a8] to-[#556d94]',
      },
      {
        id: 'st-1-2',
        headline: 'امکان انتخاب رنگ طلایی و رزگلد',
        caption: 'طول زنجیر و رنگ آبکاری دلخواه را پیش از افزودن به سبد خرید در صفحه کالا انتخاب کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'herma-pearl-layered-necklace',
        gradientClass: 'from-[#566e96] via-[#718ab2] to-[#4f658a]',
      },
    ],
  },
  {
    id: 'story-aura-earrings',
    title: 'گوشواره Aura',
    icon: 'sparkles',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'حلقه پیچ‌دار همراه با آویز مروارید',
        caption: 'گوشواره Aura با وزن بسیار سبک، مناسب استایل مینیمال روزانه و مهمانی.',
        accentLabel: 'انتخاب مجلسی',
        targetProductId: 'herma-sculpted-hoop-earrings',
        gradientClass: 'from-[#6b5c47] via-[#837158] to-[#556b8e]',
      },
    ],
  },
  {
    id: 'story-flora-bracelet',
    title: 'دستبند چارم',
    icon: 'flower',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ظرافت شاخه و قلب روی مچ دست',
        caption: 'دستبند Flora با زنجیر تنظیم سایز و ۷ آویز مینیاتوری برای ست‌کردن کنار ساعت.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'herma-botanical-charm-bracelet',
        gradientClass: 'from-[#52698e] via-[#6b83aa] to-[#5b7196]',
      },
    ],
  },
  {
    id: 'story-eclat-rings',
    title: 'ست انگشتر',
    icon: 'crown',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'سه حلقه هماهنگ در یک ست',
        caption: 'ست انگشتر Éclat با بافت پیچ، نگین ریز و مروارید برای چیدمان لایه‌ای.',
        accentLabel: 'ست ۳ عددی',
        targetProductId: 'herma-trio-pearl-rings',
        gradientClass: 'from-[#4e658a] via-[#6c85ad] to-[#576d92]',
      },
    ],
  },
  {
    id: 'story-hair-set',
    title: 'کلیپس و ساتن',
    icon: 'ribbon',
    slides: [
      {
        id: 'st-5-1',
        headline: 'مراقبت لطیف از مو با ظاهر شیک',
        caption: 'کلیپس مرواریدی و اسکرانچی ساتن ابریشمی Pearl Grace بدون ایجاد خط تا روی مو.',
        accentLabel: 'اکسسوری مو',
        targetProductId: 'herma-pearl-claw-scrunchie',
        gradientClass: 'from-[#5d769e] via-[#758eb5] to-[#637ba3]',
      },
    ],
  },
  {
    id: 'story-velvet-choker',
    title: 'چوکر مخمل',
    icon: 'heart',
    slides: [
      {
        id: 'st-6-1',
        headline: 'جلوه کلاسیک برای استایل شب',
        caption: 'چوکر مخمل مشکی و سرمه‌ای Nocturne با قاب طلایی و مروارید مرکزی.',
        accentLabel: 'استایل شب',
        targetProductId: 'herma-velvet-pearl-choker',
        gradientClass: 'from-[#495c7c] via-[#5d749a] to-[#4c5f80]',
      },
    ],
  },
  {
    id: 'story-ear-cuff',
    title: 'ست ایرکاف',
    icon: 'sun',
    slides: [
      {
        id: 'st-7-1',
        headline: 'تنوع گوشواره بدون نیاز به پیرسینگ',
        caption: 'ست ۴ تکه Muse برای ترکیب مدرن ایرکاف، حلقه مروارید و گوشواره میخی.',
        accentLabel: 'ترند گوشواره',
        targetProductId: 'herma-ear-cuff-trio',
        gradientClass: 'from-[#685a46] via-[#7f6e55] to-[#566d93]',
      },
    ],
  },
  {
    id: 'story-gift-box',
    title: 'باکس هدیه',
    icon: 'gift',
    slides: [
      {
        id: 'st-8-1',
        headline: 'هدیه‌ای به‌یادماندنی با بسته‌بندی هِرما',
        caption: 'باکس آبی پودری همراه با روبان ساتن شامپاینی و کارت پیام اختصاصی.',
        accentLabel: 'کادوپیچ شیک',
        targetProductId: 'herma-gift-box-ribbon',
        gradientClass: 'from-[#52688c] via-[#6b83aa] to-[#5a7299]',
      },
    ],
  },
];
