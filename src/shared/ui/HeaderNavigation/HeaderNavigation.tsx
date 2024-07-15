'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { Link } from '@/shared/config/i18n/navigation'

import { navList } from './config'

interface HeaderNavigationProps {
	className?: string
}

export const HeaderNavigation: FC<HeaderNavigationProps> = ({ className }) => {
	const t = useTranslations('nav')

	const headerNavList = navList.map(item => (
		<Link
			key={item.title}
			href={item.link}
			className='font-primary-med text-sm text-[#75747d] duration-200 hover:text-white'
		>
			{t(item.title)}
		</Link>
	))

	return (
		<nav
			className={clsx(
				className,
				'flex flex-wrap items-center gap-x-10 gap-y-3'
			)}
		>
			{headerNavList}
		</nav>
	)
}
