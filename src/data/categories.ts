export type CategoryId =
  | 'all'
  | 'necklaces'
  | 'earrings'
  | 'bracelets'
  | 'rings'
  | 'hair-gift';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام زیورآلات و اکسسوری‌های منتخب در فروشگاه نمونه هِرما اکسسوری',
  },
  {
    id: 'necklaces',
    title: 'گردنبند و آویز',
    shortTitle: 'گردنبند',
    description: 'گردنبندهای دولایه مرواریدی، پلاک‌های ظریف و چوکرهای مخملی',
  },
  {
    id: 'earrings',
    title: 'گوشواره و ایرکاف',
    shortTitle: 'گوشواره',
    description: 'گوشواره‌های حلقه‌ای مجسمه‌وار، آویز مروارید و ست‌های ایرکاف',
  },
  {
    id: 'bracelets',
    title: 'دستبند و النگو',
    shortTitle: 'دستبند',
    description: 'دستبندهای زنجیری چارم‌دار و النگوهای باز مینیمال',
  },
  {
    id: 'rings',
    title: 'انگشتر و ست',
    shortTitle: 'انگشتر',
    description: 'ست‌های انگشتر ظریف و انگشترهای صدف با حکاکی کلاسیک',
  },
  {
    id: 'hair-gift',
    title: 'اکسسوری مو و هدیه',
    shortTitle: 'اکسسوری مو',
    description: 'کلیپس‌های مرواریدی، کش موی ساتن و باکس‌های آماده هدیه',
  },
];
