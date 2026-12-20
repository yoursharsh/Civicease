import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';

const LANG_STORAGE_KEY = 'civicease-lang';

function getInitialLang(): 'en' | 'te' {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'te' || saved === 'en') return saved;
  } catch {
    // ignore storage errors in restricted environments
  }
  return 'en';
}

async function ensureTeluguLoaded(): Promise<void> {
  if (i18n.hasResourceBundle('te', 'translation')) return;
  const mod = await import('./te.json');
  i18n.addResourceBundle('te', 'translation', mod.default, true, true);
}

const initialLang = getInitialLang();
if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLang;
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

if (initialLang === 'te') {
  void ensureTeluguLoaded().then(() => i18n.changeLanguage('te'));
}

export async function switchLanguage(lng: 'en' | 'te'): Promise<void> {
  if (lng === 'te') {
    await ensureTeluguLoaded();
  }
  await i18n.changeLanguage(lng);
}

i18n.on('languageChanged', (lng) => {
  const normalized = lng === 'te' ? 'te' : 'en';
  if (normalized === 'te' && !i18n.hasResourceBundle('te', 'translation')) {
    void ensureTeluguLoaded().then(() => i18n.changeLanguage('te'));
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized;
  }
  try {
    localStorage.setItem(LANG_STORAGE_KEY, normalized);
  } catch {
    // ignore
  }
});
