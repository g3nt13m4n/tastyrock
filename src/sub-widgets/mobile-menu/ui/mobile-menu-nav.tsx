'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { FC } from 'react'

import { mainNavList } from '@/entities/main-nav/model/config'

import { useLocalePathname } from '@/shared/config/i18n/navigation'

import cls from './mobile-menu.module.sass'

interface MobileMenuNavProps {
	className?: string
	onClose: () => void
}

export const MobileMenuNav: FC<MobileMenuNavProps> = ({ className, onClose }) => {
	const t = useTranslations('nav')
	const pathname = useLocalePathname()
	return (
		<div className={clsx(cls.nav, className)}>
			{mainNavList.map(item => (
				<Link
					key={item.title}
					href={item.link}
					className='py-2 flex items-center gap-2'
					onClick={onClose}
				>
					<div className='shrink-0 w-5 h-5 flex items-center justify-center'>
						<item.icon className={pathname === item.link ? 'text-primary' : 'text-secondary-3'} />
					</div>
					<span
						className={clsx(
							'font-medium text-sm text-center',
							pathname === item.link ? 'text-white' : 'text-[#b5b9c8]'
						)}
					>
						{t(item.title)}
					</span>
				</Link>
			))}
		</div>
	)
}
