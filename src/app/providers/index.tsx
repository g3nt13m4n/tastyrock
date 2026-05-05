'use client'

import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { AbstractIntlMessages, NextIntlClientProvider } from 'next-intl'
import React from 'react'

import AppQueryClientProvider from '@/shared/config/api/query-client'
import { MediaContextProvider } from '@/shared/ui/media/media'

import { AppHeroUIProvider } from './hero-ui-provider'

interface Props {
	children: React.ReactNode
	intl: {
		timeZone: string
		messages: AbstractIntlMessages
		locale: string
	}
}

export const Providers = ({ children, intl }: Props) => {
	return (
		<AppQueryClientProvider>
			<NextIntlClientProvider
				messages={intl.messages}
				locale={intl.locale}
				timeZone={intl.timeZone}
			>
				<AppHeroUIProvider>
					<MediaContextProvider>{children}</MediaContextProvider>
				</AppHeroUIProvider>
			</NextIntlClientProvider>
			<ReactQueryDevtools />
		</AppQueryClientProvider>
	)
}
