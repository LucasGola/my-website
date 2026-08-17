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
    <div className='min-h-screen bg-canvas transition-colors duration-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
        <div className='text-center mb-12'>
          <h1 className='text-3xl font-bold text-ink'>{t('title')}</h1>
          <p className='mt-4 text-ink-muted'>{t('description')}</p>
        </div>

        {error ? (
          <div className='text-center text-red-500'>
            <p className='text-xl font-semibold mb-2'>{t('errorTitle')}</p>
            <p className='text-sm'>{error}</p>
            {!process.env.GITHUB_TOKEN && (
              <p className='mt-4 text-sm text-ink-muted'>{t('errorTokenHint')}</p>
            )}
          </div>
        ) : (
          <ProjectsFilterGrid repositories={repositories} />
        )}
      </div>
    </div>
  );
}
