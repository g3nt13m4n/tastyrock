'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useAppResponsive } from '@/shared/lib/use-responsive'

interface AccountTabTitleProps {
	className?: string
	title?: string
}

export const AccountTabTitle: FC<AccountTabTitleProps> = ({ className, title }) => {
	const t = useTranslations()
	const breakpoints = useAppResponsive()
	if (!breakpoints.lg) return null
	return <h1 className={clsx('mb-9 font-primary-bold text-2xl text-white', className)}>{t(title)}</h1>
}
