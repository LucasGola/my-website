import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pt-BR', 'en', 'fr', 'es'],
  defaultLocale: 'pt-BR',
  // The primary market (pt-BR) is served at the bare domain (no /pt-BR prefix);
  // other locales get an explicit prefix (/en, /fr, /es).
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];
