import createMiddleware from 'next-intl/middleware'
import { NextRequest } from 'next/server'

import { defaultLocale, locales } from './shared/config/i18n/config'

const handleI18nRouting = createMiddleware({
	locales,
	defaultLocale
})

export default async function middleware(req: NextRequest) {
	const response = handleI18nRouting(req)

	const url = new URL(req.url)
	response.headers.set('X-Path', url.pathname)

	return response
}

export const config = {
	matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
}
