import {NextResponse, NextRequest} from 'next/server';
import {fallbackLng, locales} from './app/i18n/settings';

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(req: NextRequest) {

  console.log('Middleware is running');
  // Check if there is any supported locale in the pathname
  const pathname = req.nextUrl.pathname;
  const cookieLocale = req.cookies.get('NEXT_LOCALE');

  // Ignore API routes and public files
  if (PUBLIC_FILE.test(pathname) || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // Check if the locale is in the URL and update the cookie
  const localeInUrl = locales.find((locale) => pathname.startsWith(`/${locale}`));
  if (localeInUrl) {
    console.log(`Locale in URL: ${localeInUrl}`);
    const response = NextResponse.next();
    response.headers.set("x-url", req.url)
    response.cookies.set('NEXT_LOCALE', localeInUrl);
    return response;
  }

  // If the locale is not in the URL and there's no cookie, redirect to the default locale
  if (!cookieLocale) {
    console.log('No cookie found, redirecting to default locale');
    const url = req.nextUrl.clone();
    url.pathname = `/${fallbackLng}${pathname}`;
    const response = NextResponse.redirect(url);
    response.headers.set("x-url", req.url)
    return response;
  }

  // Redirect to the cookie locale if the URL does not match the cookie locale
  if (!pathname.startsWith(`/${cookieLocale.value}`)) {
    console.log(`Redirecting to cookie locale: ${cookieLocale.value}`);
    const url = req.nextUrl.clone();
    url.pathname = `/${cookieLocale.value}${pathname}`;
    const response = NextResponse.redirect(url);
    response.headers.set("x-url", req.url)
    return response;
  }

  return NextResponse.next();
}