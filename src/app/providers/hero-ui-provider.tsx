'use client'

import { HeroUIProvider } from '@heroui/react'
import React from 'react'

import { useLocaleRouter } from '@/shared/config/i18n/navigation'

interface Props {
	children: React.ReactNode
}

export const AppHeroUIProvider = ({ children }: Props) => {
	const rounter = useLocaleRouter()
	return <HeroUIProvider navigate={rounter.push}>{children}</HeroUIProvider>
}
