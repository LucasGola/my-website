'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

const STACK_TAGS = ['NODE.JS', 'PYTHON', 'TYPESCRIPT', 'MYSQL', 'GCP'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function MetricTile({ value, label }: { value: string; label: string }) {
  return (
    <div className='bg-surface border border-surface-border rounded-lg px-4 py-3 min-w-[130px]'>
      <div className='font-mono text-xl text-accent tabular-nums'>{value}</div>
      <div className='text-xs text-ink-muted mt-1'>{label}</div>
    </div>
  );
}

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
      className='p-8 rounded-2xl bg-surface border border-surface-border'
    >
      <h3 className='text-xl font-bold text-ink mb-1'>{title}</h3>
      <p className='font-mono text-sm text-accent mb-4'>
        {stack} · {employer}
      </p>
      <p className='text-ink-muted mb-4'>{body}</p>
      <p className='text-ink font-medium border-t border-surface-border pt-4'>
        {result}
      </p>
    </motion.div>
  );
}

export default function Home() {
  const t = useTranslations('Home');

  return (
    <div className='min-h-screen bg-canvas transition-colors duration-200'>
      {/* Hero Section */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className='text-4xl sm:text-6xl font-bold text-ink mb-2'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            Lucas Gola
            <span className='cursor-blink h-10 sm:h-14 ml-1 align-middle' />
          </motion.h1>

          <motion.p
            className='text-xl sm:text-2xl font-medium text-ink-muted mb-6'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {t('heroRole')}
          </motion.p>

          <motion.p
            className='text-lg text-ink-muted mb-2 max-w-2xl'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <span className='font-mono text-ink-muted/70 mr-2'>&gt;</span>
            {t('heroTagline')}
          </motion.p>

          <motion.p
            className='text-base text-ink-muted mb-8 max-w-2xl'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.48 }}
          >
            {t('heroSubtitle')}
          </motion.p>

          <motion.div
            className='flex flex-wrap gap-2 mb-8'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            {STACK_TAGS.map((tag) => (
              <span key={tag} className='bracket-tag'>
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.div
            className='flex flex-wrap gap-3 mb-10'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.62 }}
          >
            <MetricTile value={t('metrics.m1.value')} label={t('metrics.m1.label')} />
            <MetricTile value={t('metrics.m2.value')} label={t('metrics.m2.label')} />
            <MetricTile value={t('metrics.m3.value')} label={t('metrics.m3.label')} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Link
              href='/projects'
              className='inline-flex items-center px-6 py-3 rounded-lg text-canvas bg-accent hover:opacity-90 transition-opacity font-medium'
            >
              {t('viewAllProjects')}
            </Link>
          </motion.div>
        </motion.div>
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
          className='text-3xl font-bold text-center mb-2 text-ink'
        >
          {t('projectsSectionTitle')}
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className='text-center text-ink-muted mb-12 max-w-2xl mx-auto'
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
            className='text-accent hover:opacity-80 font-medium transition-opacity'
          >
            {t('viewAllProjects')} →
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
