'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function ProjectCard({
  title,
  employer,
  stack,
  body,
  result,
  delay,
}: {
  title: string;
  employer: string;
  stack: string;
  body: string;
  result: string;
  delay: number;
}) {
  return (
    <motion.div
      variants={itemVariants}
      transition={{ delay }}
      className='group relative p-8 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300'
    >
      <div className='absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
      <div className='relative'>
        <h3 className='text-xl font-bold text-gray-900 dark:text-white mb-1'>
          {title}
        </h3>
        <p className='text-sm font-medium text-blue-600 dark:text-blue-400 mb-4'>
          {stack} · {employer}
        </p>
        <p className='text-gray-600 dark:text-gray-300 mb-4'>{body}</p>
        <p className='text-gray-900 dark:text-gray-100 font-medium border-t border-gray-200 dark:border-gray-700 pt-4'>
          {result}
        </p>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const t = useTranslations('Home');

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-200'>
      {/* Hero Section */}
      <div className='relative overflow-hidden'>
        <div className='absolute inset-0 opacity-10 dark:opacity-20'>
          <div className='absolute inset-0 bg-grid-pattern transform rotate-45' />
        </div>

        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 relative'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='text-center'
          >
            <motion.h1
              className='text-4xl sm:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {t('heroRole')}
            </motion.h1>

            <motion.p
              className='text-xl sm:text-2xl font-medium text-gray-800 dark:text-gray-200 mb-4 max-w-2xl mx-auto'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              {t('heroTagline')}
            </motion.p>

            <motion.p
              className='text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              {t('heroSubtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className='flex justify-center gap-4'
            >
              <Link
                href='/projects'
                className='inline-flex items-center px-6 py-3 rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200'
              >
                {t('viewAllProjects')}
              </Link>
              {/* TODO(cv): re-add a "downloadCV" button once a résumé PDF exists to link to. */}
            </motion.div>
          </motion.div>
        </div>

        <div className='absolute top-1/4 left-0 w-64 h-64 bg-blue-400/10 dark:bg-blue-600/10 rounded-full filter blur-3xl' />
        <div className='absolute bottom-1/4 right-0 w-64 h-64 bg-purple-400/10 dark:bg-purple-600/10 rounded-full filter blur-3xl' />
      </div>

      {/* Featured Projects */}
      <motion.div
        variants={containerVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true }}
        className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'
      >
        <motion.h2
          variants={itemVariants}
          className='text-3xl font-bold text-center mb-2 text-gray-900 dark:text-white'
        >
          {t('projectsSectionTitle')}
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className='text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto'
        >
          {t('projectsSectionSubtitle')}
        </motion.p>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <ProjectCard
            title={t('project1.title')}
            employer={t('project1.employer')}
            stack={t('project1.stack')}
            body={t('project1.body')}
            result={t('project1.result')}
            delay={0}
          />
          <ProjectCard
            title={t('project2.title')}
            employer={t('project2.employer')}
            stack={t('project2.stack')}
            body={t('project2.body')}
            result={t('project2.result')}
            delay={0.15}
          />
        </div>

        <motion.div variants={itemVariants} className='text-center mt-12'>
          <Link
            href='/projects'
            className='text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium transition-colors'
          >
            {t('viewAllProjects')} →
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
