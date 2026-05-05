'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { LocaleLink } from '@/shared/config/i18n/navigation'

import { navList } from './config'

interface HeaderNavigationProps {
	className?: string
}

export const HeaderNavigation: FC<HeaderNavigationProps> = ({ className }) => {
	const t = useTranslations('nav')

	const headerNavList = navList.map(item => (
		<LocaleLink
			key={item.title}
			href={item.link}
			className='font-medium text-sm xl:text-xs text-secondary-3 duration-200 hover:text-white'
		>
			{t(item.title)}
		</LocaleLink>
	))

	return (
		<nav className={clsx(className, 'flex flex-wrap items-center gap-x-10 xl:gap-x-5 gap-y-2')}>{headerNavList}</nav>
	)
}
