import { getTranslations } from 'next-intl/server';
import { getRepositories } from '@/lib/github';
import { ProjectsFilterGrid } from '@/components/projects-filter-grid';

export default async function ProjectsPage() {
  const t = await getTranslations('Projects');

  let repositories: Awaited<ReturnType<typeof getRepositories>> = [];
  let error: string | null = null;
  try {
    repositories = await getRepositories();
  } catch (err) {
    error = err instanceof Error ? err.message : 'Unknown error';
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-200'>
      <div className='relative overflow-hidden'>
        <div className='absolute inset-0 opacity-10 dark:opacity-20'>
          <div className='absolute inset-0 bg-grid-pattern transform rotate-45' />
        </div>
        <div className='absolute top-1/4 left-0 w-64 h-64 bg-blue-400/10 dark:bg-blue-600/10 rounded-full filter blur-3xl' />
        <div className='absolute bottom-1/4 right-0 w-64 h-64 bg-purple-400/10 dark:bg-purple-600/10 rounded-full filter blur-3xl' />

        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative'>
          <div className='text-center mb-12'>
            <h1 className='text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400'>
              {t('title')}
            </h1>
            <p className='mt-4 text-gray-600 dark:text-gray-300'>{t('description')}</p>
          </div>

          {error ? (
            <div className='text-center text-red-600 dark:text-red-400'>
              <p className='text-xl font-semibold mb-2'>{t('errorTitle')}</p>
              <p className='text-sm'>{error}</p>
              {!process.env.GITHUB_TOKEN && (
                <p className='mt-4 text-sm'>{t('errorTokenHint')}</p>
              )}
            </div>
          ) : (
            <ProjectsFilterGrid repositories={repositories} />
          )}
        </div>
      </div>
    </div>
  );
}
