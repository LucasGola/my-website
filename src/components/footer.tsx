'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { GithubIcon, LinkedinIcon } from './brand-icons';

export function Footer() {
  const t = useTranslations('Footer');
  const tNav = useTranslations('Nav');
  const year = new Date().getFullYear();

  return (
    <footer className='bg-gray-900 dark:bg-gray-950 text-white transition-colors duration-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className='text-xl font-bold mb-4'>{t('contactTitle')}</h3>
            {/* TODO: real contact details (email/phone) pending the Contact-page content pass. */}
            <p className='text-sm text-gray-400'>{t('todo')}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className='text-xl font-bold mb-4'>{t('socialTitle')}</h3>
            {/* TODO: confirm these public profile URLs are still current */}
            <div className='flex space-x-4'>
              <a
                href='https://github.com/lucasgola'
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-gray-300 transition-colors'
              >
                <GithubIcon className='h-6 w-6' />
              </a>
              <a
                href='https://www.linkedin.com/in/lucasgola/'
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-gray-300 transition-colors'
              >
                <LinkedinIcon className='h-6 w-6' />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className='text-xl font-bold mb-4'>{t('linksTitle')}</h3>
            <ul className='space-y-2'>
              <li>
                <Link href='/projects' className='hover:text-gray-300 transition-colors'>
                  {tNav('projects')}
                </Link>
              </li>
              <li>
                <Link href='/about' className='hover:text-gray-300 transition-colors'>
                  {tNav('about')}
                </Link>
              </li>
              <li>
                <Link href='/contact' className='hover:text-gray-300 transition-colors'>
                  {tNav('contact')}
                </Link>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className='mt-8 pt-8 border-t border-gray-800 text-center'>
          <p>
            &copy; {year} Lucas Gola. {t('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
