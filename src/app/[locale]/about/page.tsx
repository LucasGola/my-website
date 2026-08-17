import { getTranslations } from 'next-intl/server';

export default async function AboutPage() {
  const t = await getTranslations('About');

  return (
    <div className='min-h-screen bg-canvas transition-colors duration-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
        <h1 className='text-3xl font-bold text-center mb-4 text-ink'>{t('title')}</h1>
        {/* TODO(content): personal/hobbies content pending Lucas's input — secondary to the recruiter-facing pages by design. */}
        <p className='text-center text-ink-muted'>{t('todo')}</p>
      </div>
    </div>
  );
}
