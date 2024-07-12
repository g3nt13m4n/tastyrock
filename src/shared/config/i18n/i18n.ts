import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';
import { locales, translations } from './config';

export default getRequestConfig(async ({locale}) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) notFound();

  return {
    messages: {
      ...(await import(`@/translations/${locale}/common.json`)).default,
      ...(await import(`@/translations/${locale}/store.json`)).default,
      ...(await import(`@/translations/${locale}/about.json`)).default,
    }
  };
});