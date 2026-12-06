import type { CategoryId } from './categories';

import pearlNecklaceImg from '../assets/images/product_pearl_necklace_1796546894763.jpg';
import sculptedEarringsImg from '../assets/images/product_sculpted_earrings_1796546895041.jpg';
import charmBraceletImg from '../assets/images/product_charm_bracelet_1796546895479.jpg';
import stackableRingsImg from '../assets/images/product_stackable_rings_1796546894936.jpg';
import hairClawPearlImg from '../assets/images/product_hair_claw_pearl_1796546896757.jpg';

import velvetChokerSvg from '../assets/images/product_velvet_choker.svg';
import earCuffSetSvg from '../assets/images/product_ear_cuff_set.svg';
import bangleCuffSvg from '../assets/images/product_bangle_cuff.svg';
import signetRingSvg from '../assets/images/product_signet_ring.svg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'herma-pearl-layered-necklace',
    title: 'گردنبند دولایه مروارید آب‌شیرین هِرما مدل Lunaria',
    englishModel: 'HERMA Lunaria Pearl Duo',
    brandName: 'HERMA',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و آویز',
    image: pearlNecklaceImg,
    gallery: [pearlNecklaceImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'گردنبند دولایه با زنجیر ظریف طلایی شامپاینی و آویز مروارید طبیعی فرم‌دار برای استایل روزمره و مجلسی.',
    fullDescription:
      'مدل نمونه Lunaria ترکیبی از دو زنجیر هم‌راستا با طول پلکانی و مروارید درخشان آب‌شیرین است که به‌تنهایی روی یقه باز یا همراه شومیز جلوه‌ای مرتب و ظریف می‌سازد. این مشخصات به‌صورت نمونه برای نمایش تجربه انتخاب رنگ و طول زنجیر در فروشگاه هِرما اکسسوری طراحی شده است.',
    variants: [
      {
        id: 'lunaria-gold-40',
        label: 'طلایی شامپاینی · ۴۰+۵ سانتی‌متر',
        colorName: 'طلایی شامپاینی',
        colorHex: '#c5a059',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۰+۵ سانتی‌متر (استاندارد)',
        price: 785000,
        originalPrice: 920000,
        stock: 9,
        image: pearlNecklaceImg,
      },
      {
        id: 'lunaria-rosegold-40',
        label: 'رزگلد ملایم · ۴۰+۵ سانتی‌متر',
        colorName: 'رزگلد ملایم',
        colorHex: '#c98f82',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۰+۵ سانتی‌متر (استاندارد)',
        price: 795000,
        originalPrice: 920000,
        stock: 5,
        image: pearlNecklaceImg,
      },
      {
        id: 'lunaria-gold-45',
        label: 'طلایی شامپاینی · ۴۵+۵ سانتی‌متر',
        colorName: 'طلایی شامپاینی',
        colorHex: '#b88f46',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۵+۵ سانتی‌متر (بلند)',
        price: 830000,
        stock: 0,
        image: pearlNecklaceImg,
      },
    ],
    specs: [
      { label: 'جنس زنجیر (نمونه)', value: 'استیل ضدحساسیت ۳۱۶L با آبکاری PVD' },
      { label: 'نوع نگین / سنگ', value: 'مروارید آب‌شیرین پرورشی با درخشش طبیعی' },
      { label: 'طول زنجیر', value: '۴۰ تا ۴۵ سانتی‌متر همراه با ۵ سانتی‌متر زنجیر تنظیم' },
      { label: 'نوع قفل', value: 'قفل خرچنگی ظریف قابل تنظیم' },
      { label: 'نکته نگهداری', value: 'دور از عطر مستقیم و رطوبت مداوم نگهداری شود' },
    ],
    faqs: [
      {
        question: 'آیا دو ردیف این گردنبند به‌صورت جداگانه هم قابل استفاده هستند؟',
        answer: 'در طراحی نمونه، دو زنجیر روی یک قفل مشترک قرار دارند تا در طول روز به هم گره نخورند و به‌راحتی بسته شوند.',
      },
      {
        question: 'طول ۴۰ سانتی‌متر روی گردن در چه قسمتی قرار می‌گیرد؟',
        answer: 'ردیف اول روی استخوان ترقوه و ردیف دوم حدود ۳ تا ۴ سانتی‌متر پایین‌تر می‌نشیند.',
      },
    ],
  },
  {
    id: 'herma-sculpted-hoop-earrings',
    title: 'گوشواره حلقه‌ای پیچ‌دار با آویز مروارید مدل Aura',
    englishModel: 'HERMA Aura Sculpted Hoops',
    brandName: 'HERMA',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره و ایرکاف',
    image: sculptedEarringsImg,
    gallery: [sculptedEarringsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'گوشواره حلقه‌ای بافت‌دار سبک با آویز مروارید جداشونده؛ مناسب استایل مینیمال روزانه و مهمانی.',
    fullDescription:
      'گوشواره Aura با حلقه پیچ‌دار صیقلی و مروارید درخشان، وزن بسیار سبکی روی گوش دارد و بدون ایجاد کشش در استفاده طولانی‌مدت به‌راحتی ست می‌شود.',
    variants: [
      {
        id: 'aura-gold-hook',
        label: 'طلایی صیقلی · قفل میخی/قلاب ظریف',
        colorName: 'طلایی صیقلی',
        colorHex: '#c59f59',
        optionGroupLabel: 'مدل و وزن',
        optionValue: 'حلقه ۲۵ میلی‌متری · سبک',
        price: 640000,
        originalPrice: 760000,
        stock: 12,
        image: sculptedEarringsImg,
      },
      {
        id: 'aura-silver-hook',
        label: 'نقره‌ای پلاتینی · قفل میخی/قلاب ظریف',
        colorName: 'نقره‌ای پلاتینی',
        colorHex: '#94a3b8',
        optionGroupLabel: 'مدل و وزن',
        optionValue: 'حلقه ۲۵ میلی‌متری · سبک',
        price: 620000,
        stock: 6,
        image: sculptedEarringsImg,
      },
    ],
    specs: [
      { label: 'قطر حلقه', value: '۲۵ میلی‌متر (سایز متوسط و کاربردی)' },
      { label: 'جنس بدنه (نمونه)', value: 'آلیاژ برنج با آبکاری براق ضدحساسیت' },
      { label: 'جزئیات آویز', value: 'مروارید قطره شکل سفید شیری' },
      { label: 'وزن حدودی جفت', value: '۶.۵ گرم (فوق‌سبک)' },
    ],
    faqs: [
      {
        question: 'آیا آویز مروارید این گوشواره برای گوش‌های حساس سنگین نیست؟',
        answer: 'خیر، وزن کلی جفت گوشواره سبک طراحی شده تا در مهمانی‌های چندساعته احساس خستگی ایجاد نکند.',
      },
    ],
  },
  {
    id: 'herma-botanical-charm-bracelet',
    title: 'دستبند زنجیری با آویز برگ و قلب مدل Flora',
    englishModel: 'HERMA Flora Charm Bracelet',
    brandName: 'HERMA',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و النگو',
    image: charmBraceletImg,
    gallery: [charmBraceletImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'دستبند ظریف دخترانه و زنانه با آویزهای کوچک برگ، گل و قلب و زنجیر قابل تنظیم سایز مچ.',
    fullDescription:
      'Flora با جزئیات ظریف الهام‌گرفته از شاخه‌های طبیعی، گزینه‌ای محبوب برای تکمیل ساعت مچی یا هدیه‌دادن به عزیزان است.',
    variants: [
      {
        id: 'flora-gold-std',
        label: 'طلایی گرم · ۱۶ تا ۱۹ سانتی‌متر',
        colorName: 'طلایی گرم',
        colorHex: '#c5a059',
        optionGroupLabel: 'سایز مچ',
        optionValue: '۱۶ تا ۱۹ سانتی‌متر (قابل تنظیم)',
        price: 495000,
        originalPrice: 590000,
        stock: 14,
        image: charmBraceletImg,
      },
      {
        id: 'flora-champagne-sm',
        label: 'شامپاینی روشن · ۱۵ تا ۱۸ سانتی‌متر',
        colorName: 'شامپاینی روشن',
        colorHex: '#d8be89',
        optionGroupLabel: 'سایز مچ',
        optionValue: '۱۵ تا ۱۸ سانتی‌متر (ظریف)',
        price: 495000,
        stock: 7,
        image: charmBraceletImg,
      },
    ],
    specs: [
      { label: 'طول دستبند', value: '۱۶ سانتی‌متر + ۳ سانتی‌متر زنجیر افزایش سایز' },
      { label: 'جنس و آبکاری (نمونه)', value: 'استیل ضدزنگ با روکش طلای شامپاینی' },
      { label: 'تعداد آویز', value: '۷ آویز مینیاتوری برگ، شکوفه و قلب' },
      { label: 'کاربرد پیشنهادی', value: 'استفاده روزمره و ست‌کردن کنار ساعت مچی' },
    ],
    faqs: [
      {
        question: 'آیا برای مچ‌های بسیار ظریف هم مناسب است؟',
        answer: 'بله، حلقه قفل می‌تواند روی حلقه‌های ابتدایی زنجیر بسته شود و برای مچ‌های ظریف کاملاً اندازه می‌شود.',
      },
    ],
  },
  {
    id: 'herma-trio-pearl-rings',
    title: 'ست سه عددی انگشتر ظریف مروارید و نگین مدل Éclat',
    englishModel: 'HERMA Éclat Stackable Trio',
    brandName: 'HERMA',
    categoryId: 'rings',
    categoryLabel: 'انگشتر و ست',
    image: stackableRingsImg,
    gallery: [stackableRingsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'سه حلقه هماهنگ با بافت پیچ، نگین ریز زیرکونیا و تک‌مروارید؛ قابل استفاده به‌صورت تکی یا ترکیبی.',
    fullDescription:
      'ست سه عددی Éclat آزادی عمل کاملی برای چیدمان انگشترها روی یک یا چند انگشت فراهم می‌کند و جلوه‌ای درخشان اما مینیمال به دست‌ها می‌دهد.',
    variants: [
      {
        id: 'eclat-free-gold',
        label: 'طلایی ظریف · سایز آزاد قابل تنظیم',
        colorName: 'طلایی ظریف',
        colorHex: '#c5a059',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'فری‌سایز (مناسب ۶ تا ۸)',
        price: 540000,
        originalPrice: 650000,
        stock: 15,
        image: stackableRingsImg,
      },
      {
        id: 'eclat-size6-gold',
        label: 'طلایی ظریف · سایز استاندارد ۶',
        colorName: 'طلایی روشن',
        colorHex: '#d5b77c',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۶ (قطر ۱۶.۵ میلی‌متر)',
        price: 540000,
        stock: 5,
        image: stackableRingsImg,
      },
    ],
    specs: [
      { label: 'تعداد در ست', value: '۳ عدد انگشتر هماهنگ در یک بسته' },
      { label: 'نوع نگین (نمونه)', value: 'زیرکونیا تراش مارکیز و مروارید کوچک' },
      { label: 'آبکاری', value: 'روکش طلایی براق مقاوم در برابر کدرشدن روزمره' },
    ],
    faqs: [
      {
        question: 'آیا امکان استفاده جداگانه از هر حلقه وجود دارد؟',
        answer: 'بله، هر سه حلقه مستقل هستند و می‌توانید آن‌ها را هم‌زمان یا در دست‌های مختلف استفاده کنید.',
      },
    ],
  },
  {
    id: 'herma-pearl-claw-scrunchie',
    title: 'ست کلیپس مرواریدی و کش موی ساتن ابریشمی مدل Pearl Grace',
    englishModel: 'HERMA Pearl Grace Hair Set',
    brandName: 'HERMA',
    categoryId: 'hair-gift',
    categoryLabel: 'اکسسوری مو و هدیه',
    image: hairClawPearlImg,
    gallery: [hairClawPearlImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کلیپس با دندانه‌های محکم و تزیین مروارید سفید همراه کش موی ساتن نرم و روبان آبی پودری هدیه.',
    fullDescription:
      'مجموعه Pearl Grace برای جمع‌کردن سریع موها بدون کشیدگی و آسیب طراحی شده است؛ کش ساتن لغزنده از شکستگی مو جلوگیری می‌کند و کلیپس مرواریدی استایل مو را شیک و مجلسی نشان می‌دهد.',
    variants: [
      {
        id: 'grace-champagne',
        label: 'کرم مرواریدی · اسکرانچی ساتن شامپاینی',
        colorName: 'شامپاینی',
        colorHex: '#d6c1a3',
        optionGroupLabel: 'ترکیب رنگ ست',
        optionValue: 'کلیپس ۱۰ سانتی‌متری + اسکرانچی ساتن',
        price: 385000,
        originalPrice: 460000,
        stock: 18,
        image: hairClawPearlImg,
      },
      {
        id: 'grace-powder-blue',
        label: 'کرم مرواریدی · اسکرانچی آبی پودری',
        colorName: 'آبی پودری',
        colorHex: '#9fb2cc',
        optionGroupLabel: 'ترکیب رنگ ست',
        optionValue: 'کلیپس ۱۰ سانتی‌متری + اسکرانچی آبی پودری',
        price: 385000,
        stock: 10,
        image: hairClawPearlImg,
      },
    ],
    specs: [
      { label: 'طول کلیپس', value: '۱۰ سانتی‌متر مناسب موهای متوسط تا پرپشت' },
      { label: 'جنس کش مو', value: 'ساتن ابریشمی لطیف ضدگره‌خوردگی' },
      { label: 'محتویات بسته نمونه', value: '۱ عدد کلیپس مرواریدی + ۱ عدد اسکرانچی + روبان کادو' },
    ],
    faqs: [
      {
        question: 'آیا کلیپس برای موهای پرپشت هم نگه‌داری کافی دارد؟',
        answer: 'فنر فلزی تقویت‌شده و دندانه‌های داخلی، حجم متوسط تا پرپشت مو را به‌خوبی ثابت نگه می‌دارد.',
      },
    ],
  },
  {
    id: 'herma-velvet-pearl-choker',
    title: 'چوکر مخمل با آویز مروارید قاب‌دار مدل Nocturne',
    englishModel: 'HERMA Nocturne Velvet Choker',
    brandName: 'HERMA',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و آویز',
    image: velvetChokerSvg,
    gallery: [velvetChokerSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'چوکر نرم مخملی با پلاک مروارید قاب طلایی؛ انتخابی جذاب برای استایل شب و لباس‌های یقه باز.',
    fullDescription:
      'چوکر Nocturne تضاد چشم‌نوازی میان بافت مات مخمل و درخشش مروارید و طلا ایجاد می‌کند و با زنجیر تنظیم پشت گردن به‌آسانی اندازه می‌شود.',
    variants: [
      {
        id: 'nocturne-black',
        label: 'مخمل مشکی · قفل طلایی',
        colorName: 'مشکی مخملی',
        colorHex: '#1d2432',
        optionGroupLabel: 'طول بند',
        optionValue: '۳۳ تا ۳۸ سانتی‌متر',
        price: 420000,
        originalPrice: 490000,
        stock: 11,
        image: velvetChokerSvg,
      },
      {
        id: 'nocturne-navy',
        label: 'مخمل سرمه‌ای · قفل طلایی',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#394d70',
        optionGroupLabel: 'طول بند',
        optionValue: '۳۳ تا ۳۸ سانتی‌متر',
        price: 420000,
        stock: 6,
        image: velvetChokerSvg,
      },
    ],
    specs: [
      { label: 'جنس بند', value: 'نوار مخمل لطیف با پهنای ۸ میلی‌متر' },
      { label: 'پلاک مرکزی', value: 'قاب طلایی شامپاینی با مروارید وسط' },
      { label: 'طول قابل تنظیم', value: '۳۳ سانتی‌متر + ۵ سانتی‌متر زنجیر' },
    ],
    faqs: [
      {
        question: 'آیا لبه مخمل پشت گردن ایجاد خارش می‌کند؟',
        answer: 'در طراحی نمونه، بافت پشت نوار نرم و دوخت اتصالات فلزی با قفل گرد انجام شده تا روی پوست راحت باشد.',
      },
    ],
  },
  {
    id: 'herma-ear-cuff-trio',
    title: 'ست ایرکاف و گوشواره میخی مینیمال مدل Muse',
    englishModel: 'HERMA Muse Ear Cuff Set',
    brandName: 'HERMA',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره و ایرکاف',
    image: earCuffSetSvg,
    gallery: [earCuffSetSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'ست سه‌تکه شامل ایرکاف بدون نیاز به سوراخ گوش، حلقه کوچک مرواریدی و گوشواره میخی.',
    fullDescription:
      'ست Muse به شما اجازه می‌دهد بدون نیاز به پیرسینگ اضافه، چیدمان مدرن و چندلایه روی لاله گوش بسازید.',
    variants: [
      {
        id: 'muse-gold-set',
        label: 'طلایی کلاسیک · ست کامل',
        colorName: 'طلایی کلاسیک',
        colorHex: '#c5a059',
        optionGroupLabel: 'محتوای پک',
        optionValue: 'ایرکاف + حلقه مروارید + جفت میخی',
        price: 460000,
        originalPrice: 540000,
        stock: 20,
        image: earCuffSetSvg,
      },
    ],
    specs: [
      { label: 'نحوه نصب ایرکاف', value: 'فشاری بدون نیاز به سوراخ اضافی گوش' },
      { label: 'متریال (نمونه)', value: 'آلیاژ سبک با روکش طلای شامپاینی' },
      { label: 'تعداد قطعات', value: '۴ قطعه هماهنگ برای ترکیب چیدمان گوش' },
    ],
    faqs: [
      {
        question: 'آیا ایرکاف روی گوش ثابت می‌ماند؟',
        answer: 'بله، دهانه ایرکاف به‌گونه‌ای فرم‌دهی شده که با فشار ملایم روی لبه غضروف گوش قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'herma-cabochon-bangle',
    title: 'النگو باز با نگین آبی پودری مدل Serenity Cuff',
    englishModel: 'HERMA Serenity Open Cuff',
    brandName: 'HERMA',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و النگو',
    image: bangleCuffSvg,
    gallery: [bangleCuffSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'النگوی باز مجلسی با فرم منحنی، رنگ طلایی صیقلی و دو سنگ کابوشن آبی پودری هماهنگ با هویت هِرما.',
    fullDescription:
      'Serenity Cuff با دهانه باز قابل تنظیم ملایم، به زیبایی روی مچ قرار می‌گیرد و رنگ آبی پودری نگین‌های دو سر آن با استایل‌های روشن، سفید و کرم هماهنگی چشمگیری دارد.',
    variants: [
      {
        id: 'serenity-cuff-std',
        label: 'طلایی و آبی پودری',
        colorName: 'طلایی و آبی پودری',
        colorHex: '#4a628a',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز · دهانه باز',
        price: 690000,
        stock: 9,
        image: bangleCuffSvg,
      },
    ],
    specs: [
      { label: 'فرم بدنه', value: 'بیضی ارگونومیک متناسب با انحنای مچ دست' },
      { label: 'سنگ تزیینی (نمونه)', value: 'کابوشن صیقلی آبی پودری' },
      { label: 'قطر داخلی', value: 'حدود ۵.۸ سانتی‌متر (کمی انعطاف‌پذیر)' },
    ],
    faqs: [
      {
        question: 'چطور این النگو را روی دست بپوشیم؟',
        answer: 'کافی است دهانه باز را از باریک‌ترین قسمت کنار مچ عبور دهید و سپس النگو را به سمت بالا بچرخانید.',
      },
    ],
  },
  {
    id: 'herma-nacre-signet-ring',
    title: 'انگشتر صدف و حکاکی ظریف مدل Atelier Signet',
    englishModel: 'HERMA Atelier Signet',
    brandName: 'HERMA',
    categoryId: 'rings',
    categoryLabel: 'انگشتر و ست',
    image: signetRingSvg,
    gallery: [signetRingSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'انگشتر سیگنت مدرن با صفحه صدفی روشن و نقش ظریف برگ، الهام‌گرفته از امضای بصری هِرما.',
    fullDescription:
      'Atelier Signet برای علاقه‌مندان به اکسسوری‌های خاص و متفاوت طراحی شده است؛ صفحه صدفی ملایم آن نور را با طیف آبی و شیری بازتاب می‌دهد.',
    variants: [
      {
        id: 'signet-pearl-6',
        label: 'صدف شیری · سایز ۶',
        colorName: 'صدف شیری و طلایی',
        colorHex: '#e6ded0',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۶ (۵۲ میلی‌متر محیط)',
        price: 580000,
        originalPrice: 660000,
        stock: 8,
        image: signetRingSvg,
      },
      {
        id: 'signet-blue-7',
        label: 'صدف آبی پودری · سایز ۷',
        colorName: 'صدف آبی پودری',
        colorHex: '#b8c4d8',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۷ (۵۴.۵ میلی‌متر محیط)',
        price: 580000,
        stock: 4,
        image: signetRingSvg,
      },
    ],
    specs: [
      { label: 'تزئین رویه', value: 'صفحه صدفی با خط ظریف گیاهی' },
      { label: 'پهنای تاج', value: '۱۲ میلی‌متر' },
      { label: 'جنس پایه (نمونه)', value: 'استیل با آبکاری طلایی گرم' },
    ],
    faqs: [
      {
        question: 'چگونه سایز مناسب انگشتر را تشخیص دهیم؟',
        answer: 'می‌توانید دور انگشت مورد نظر را با یک نوار کاغذی اندازه بگیرید و با محیط داخلی ۵۲ یا ۵۴.۵ میلی‌متر تطبیق دهید.',
      },
    ],
  },
  {
    id: 'herma-gift-box-ribbon',
    title: 'باکس هدیه اختصاصی هِرما همراه روبان ساتن و کارت پیام',
    englishModel: 'HERMA Boutique Gift Box',
    brandName: 'HERMA',
    categoryId: 'hair-gift',
    categoryLabel: 'اکسسوری مو و هدیه',
    image: silkScarfSvg,
    gallery: [silkScarfSvg],
    hasVariants: false,
    shortDescription:
      'جعبه کادویی شیک با رنگ آبی پودری، روبان ساتن شامپاینی، کیسه پارچه‌ای نگهداری زیورآلات و کارت پیام.',
    fullDescription:
      'اگر زیورآلات هِرما را برای هدیه‌دادن انتخاب کرده‌اید، این باکس اختصاصی جلوه هدیه شما را کامل می‌کند و پس از آن نیز به‌عنوان جعبه نظم‌دهنده زیورآلات روی میز آرایش کاربرد دارد.',
    variants: [
      {
        id: 'herma-gift-std',
        label: 'جعبه آبی پودری و روبان شامپاینی',
        colorName: 'آبی پودری و شامپاینی',
        colorHex: '#b8c4d8',
        optionGroupLabel: 'اقلام همراه',
        optionValue: 'باکس مقوایی سخت + کیسه مخملی + کارت پیام',
        price: 265000,
        stock: 25,
        image: silkScarfSvg,
      },
    ],
    specs: [
      { label: 'ابعاد جعبه', value: '۱۴ × ۱۴ × ۵ سانتی‌متر' },
      { label: 'پوشش داخلی', value: 'اسفنج مخملی مناسب گردنبند، انگشتر و گوشواره' },
      { label: 'اقلام داخل بسته (نمونه)', value: 'روبان ساتن شامپاینی + کارت یادداشت هِرما' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
