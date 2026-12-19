export type Lang = 'en' | 'da';
export type Page = 'home' | 'teachers' | 'events' | 'shop' | 'play' | 'join' | 'joinTeacher' | 'joinSpace';

export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'da', label: 'DA', name: 'Dansk' },
];

const SLUGS: Record<Page, string> = {
  home: '',
  teachers: 'teachers',
  events: 'events',
  shop: 'mat-and-more',
  play: 'play',
  join: 'join',
  joinTeacher: 'join/teacher',
  joinSpace: 'join/space',
};

export function path(lang: Lang, page: Page): string {
  return `${lang === 'da' ? '/da' : ''}/${SLUGS[page]}`;
}

export const UI = {
  en: {
    skip: 'Skip to content',
    home: 'Mat & Meet, home',
    nav: { how: 'How it works', events: 'Events', shop: 'Mat & More', teachers: 'For teachers' },
    join: 'Join the pilot',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    foot: {
      line: 'Yoga with people near you. Starting in Kolding.',
      practise: 'Practise',
      teach: 'Teach',
      prototype: 'Try the prototype',
      play: 'Play our little game',
      forTeachers: 'For yoga teachers',
      apply: 'Apply to teach',
      made: '© 2026 Mat & Meet. Made in Denmark by Chandana & Julia.',
      status: 'The app is a prototype in development.',
    },
  },
  da: {
    skip: 'Spring til indhold',
    home: 'Mat & Meet, forside',
    nav: { how: 'Sådan virker det', events: 'Events', shop: 'Mat & More', teachers: 'For yogalærere' },
    join: 'Vær med i piloten',
    openMenu: 'Åbn menu',
    closeMenu: 'Luk menu',
    language: 'Sprog',
    foot: {
      line: 'Yoga sammen med folk tæt på dig. Vi starter i Kolding.',
      practise: 'Dyrk yoga',
      teach: 'Undervis',
      prototype: 'Prøv prototypen',
      play: 'Spil vores lille spil',
      forTeachers: 'For yogalærere',
      apply: 'Søg om at undervise',
      made: '© 2026 Mat & Meet. Lavet i Danmark af Chandana & Julia.',
      status: 'Appen er en prototype under udvikling.',
    },
  },
} as const;
