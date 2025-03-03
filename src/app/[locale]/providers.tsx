'use client'

import { HeroUIProvider } from '@heroui/react'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { AbstractIntlMessages, NextIntlClientProvider } from 'next-intl'
import React from 'react'

import AppQueryClientProvider from '@/shared/config/api/query-client'

import { MediaProvider } from './media-provider'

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
			<HeroUIProvider>
				<NextIntlClientProvider
					messages={intl.messages}
					locale={intl.locale}
					timeZone={intl.timeZone}
				>
					<MediaProvider>{children}</MediaProvider>
				</NextIntlClientProvider>
			</HeroUIProvider>
			<ReactQueryDevtools />
		</AppQueryClientProvider>
	)
}
