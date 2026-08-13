'use client';

import { motion } from 'framer-motion';
import { ExternalLink, GitFork, Star, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import type { Repository } from '@/lib/github';
import { GithubIcon } from './brand-icons';

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  TypeScript: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Python: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Java: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  HTML: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  CSS: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  PHP: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
  Ruby: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  'C++': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
  'C#': 'bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200',
  Go: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200',
  Rust: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  Swift: 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200',
  Kotlin: 'bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-200',
  Dart: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
};
const DEFAULT_COLOR = 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ProjectsFilterGrid({ repositories }: { repositories: Repository[] }) {
  const t = useTranslations('Projects');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  const availableLanguages = useMemo(() => {
    const langs = new Set<string>();
    repositories.forEach((repo) =>
      Object.keys(repo.languages).forEach((lang) => langs.add(lang)),
    );
    return Array.from(langs).sort();
  }, [repositories]);

  const filteredRepositories = repositories.filter((repo) => {
    if (selectedLanguages.length === 0) return true;
    return selectedLanguages.some((lang) => lang in repo.languages);
  });

  const toggleLanguage = (language: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(language) ? prev.filter((l) => l !== language) : [...prev, language],
    );
  };

  return (
    <>
      <motion.div variants={containerVariants} initial='hidden' animate='visible' className='mb-8'>
        <div className='group relative p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-lg'>
          <h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-4'>
            {t('filtersTitle')}
          </h3>
          <div className='flex flex-wrap gap-2'>
            {availableLanguages.map((language) => (
              <motion.button
                key={language}
                variants={itemVariants}
                onClick={() => toggleLanguage(language)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 transform hover:-translate-y-1 ${
                  selectedLanguages.includes(language)
                    ? `${LANGUAGE_COLORS[language] ?? DEFAULT_COLOR} ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-gray-900 shadow-md`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {language}
                {selectedLanguages.includes(language) && <X className='h-3 w-3' />}
              </motion.button>
            ))}
          </div>
          {selectedLanguages.length > 0 && (
            <button
              onClick={() => setSelectedLanguages([])}
              className='mt-4 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors'
            >
              {t('clearFilters')}
            </button>
          )}
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial='hidden'
        animate='visible'
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
      >
        {filteredRepositories.map((repo) => (
          <motion.div
            key={repo.id}
            variants={itemVariants}
            className='group relative p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2'
          >
            <div className='relative'>
              <h3 className='text-xl font-bold text-gray-900 dark:text-white mb-2'>
                {repo.name.replace(/-/g, ' ').replace(/_/g, ' ')}
              </h3>
              <p className='text-gray-600 dark:text-gray-300 mb-4 h-20 overflow-y-auto'>
                {repo.description || t('noDescription')}
              </p>

              {Object.keys(repo.languages).length > 0 && (
                <div className='mb-4 flex flex-wrap gap-2'>
                  {Object.keys(repo.languages).map((language) => (
                    <span
                      key={language}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${LANGUAGE_COLORS[language] ?? DEFAULT_COLOR}`}
                    >
                      {language}
                    </span>
                  ))}
                </div>
              )}

              <div className='flex items-center space-x-4 mb-4'>
                <div className='flex items-center text-gray-600 dark:text-gray-300'>
                  <Star className='h-4 w-4 mr-1' />
                  <span>{repo.stargazers_count}</span>
                </div>
                <div className='flex items-center text-gray-600 dark:text-gray-300'>
                  <GitFork className='h-4 w-4 mr-1' />
                  <span>{repo.forks_count}</span>
                </div>
              </div>

              <div className='flex space-x-4'>
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors'
                  >
                    <ExternalLink className='h-4 w-4 mr-1' />
                    {t('liveDemo')}
                  </a>
                )}
                <a
                  href={repo.html_url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors'
                >
                  <GithubIcon className='h-4 w-4 mr-1' />
                  {t('viewCode')}
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredRepositories.length === 0 && (
        <p className='text-center py-12 text-gray-600 dark:text-gray-300'>{t('noResults')}</p>
      )}
    </>
  );
}
