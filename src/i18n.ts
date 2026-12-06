import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import bn from './locales/bn.json';
import hi from './locales/hi.json';

export const supportedLanguages = ['en', 'bn', 'hi'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];
export const LANGUAGE_STORAGE_KEY = 'listNcart_language';

const getInitialLanguage = (): SupportedLanguage => {
  if (typeof window === 'undefined') {
    return 'en';
  }

  try {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return supportedLanguages.includes(savedLanguage as SupportedLanguage)
      ? (savedLanguage as SupportedLanguage)
      : 'en';
  } catch (error) {
    console.error('Failed to read saved language preference', error);
    return 'en';
  }
};

const updateDocumentLanguage = (language: string) => {
  const resolvedLanguage = supportedLanguages.includes(language as SupportedLanguage)
    ? (language as SupportedLanguage)
    : 'en';

  if (typeof document === 'undefined') {
    return;
  }

  document.documentElement.lang = resolvedLanguage;
  document.title = i18n.t('metadata.title', { lng: resolvedLanguage });
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('metadata.description', { lng: resolvedLanguage }));
  document
    .querySelector('meta[property="og:title"]')
    ?.setAttribute('content', i18n.t('metadata.ogTitle', { lng: resolvedLanguage }));
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute('content', i18n.t('metadata.ogDescription', { lng: resolvedLanguage }));
};

void i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      bn: { translation: bn },
      hi: { translation: hi },
    },
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    supportedLngs: supportedLanguages,
    interpolation: {
      escapeValue: false,
    },
    returnNull: false,
  });

i18n.on('languageChanged', (language) => {
  updateDocumentLanguage(language);

  try {
    window.localStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      supportedLanguages.includes(language as SupportedLanguage) ? language : 'en',
    );
  } catch (error) {
    console.error('Failed to save language preference', error);
  }
});

updateDocumentLanguage(i18n.language);

export default i18n;
