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
        className='p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors'
      >
        <Languages className='h-5 w-5 text-gray-700 dark:text-gray-200' />
      </motion.button>

      <div className='absolute right-0 mt-2 w-40 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50'>
        {routing.locales.map((code) => (
          <motion.button
            key={code}
            whileHover={{ x: 5 }}
            onClick={() => router.replace(pathname, { locale: code })}
            className={`w-full text-left px-4 py-2 text-sm transition-colors ${
              locale === code
                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {LANGUAGE_NAMES[code]}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
