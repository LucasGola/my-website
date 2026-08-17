'use client';

import { motion } from 'framer-motion';
import { Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { routing } from '@/i18n/routing';
import { usePathname, useRouter } from '@/i18n/navigation';

const LANGUAGE_NAMES: Record<(typeof routing.locales)[number], string> = {
  'pt-BR': 'Português',
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

export function LanguageSelector() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('Language');

  return (
    <div className='relative group'>
      <motion.button
        aria-label={t('toggle')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className='p-2 rounded-full bg-surface border border-surface-border hover:border-accent transition-colors'
      >
        <Languages className='h-5 w-5 text-ink-muted' />
      </motion.button>

      <div className='absolute right-0 mt-2 w-40 py-2 bg-surface border border-surface-border rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50'>
        {routing.locales.map((code) => (
          <motion.button
            key={code}
            whileHover={{ x: 5 }}
            onClick={() => router.replace(pathname, { locale: code })}
            className={`w-full text-left px-4 py-2 text-sm transition-colors ${
              locale === code
                ? 'text-accent'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {LANGUAGE_NAMES[code]}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
