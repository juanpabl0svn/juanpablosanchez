import { ui, defaultLang, type Lang, type UIKey } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return value === 'es' || value === 'en';
}

export function useTranslations(lang: Lang = defaultLang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}
