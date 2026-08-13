import { getTranslations } from 'next-intl/server';

export default async function ContactPage() {
  const t = await getTranslations('Contact');

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
        <h1 className='text-3xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400'>
          {t('title')}
        </h1>
        {/* TODO(content): contact channels + form pending Lucas's input (fix v1 bug: name/email collected but discarded). */}
        <p className='text-center text-gray-600 dark:text-gray-300'>{t('todo')}</p>
      </div>
    </div>
  );
}
