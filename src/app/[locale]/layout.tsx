import { fontsVariables } from '../assets/fonts'
import { Providers } from '../providers'
import { merge } from 'lodash'
import type { Metadata } from 'next'
import { getLocale, getMessages, getTimeZone } from 'next-intl/server'
import { headers } from 'next/headers'
import React from 'react'

import { RootHead } from './head'

import '../assets/styles/globals.sass'

interface Props {
	children: React.ReactNode
	params: {
		locale: string
	}
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || ''

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
	const { locale } = await params
	const headersList = await headers()
	const path = headersList.get('X-Path')?.split('/').filter(Boolean).slice(1).join('/')
	const meta = (await import(`@/translations/${locale}/metadata.json`)).default.metadata
	if (!path) return meta.base
	const extend = meta['/' + path]
	return merge({ metadataBase: new URL(SITE_URL) }, meta.base, extend) as Metadata
}

export default async function LocaleLayout({ children, params }: Props) {
	const messages = await getMessages()
	const locale = await getLocale()
	const timeZone = await getTimeZone()

	return (
		<html
			className={fontsVariables}
			lang={locale}
		>
			<RootHead />
			<body className='scrollbar-2'>
				<Providers
					intl={{
						timeZone,
						messages,
						locale
					}}
				>
					{children}
				</Providers>
			</body>
		</html>
	)
}
