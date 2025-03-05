'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { mainNavList } from '@/entities/main-nav/model/config'

import { Link, usePathname } from '@/shared/config/i18n/navigation'
import { Media } from '@/shared/ui/media/media'

interface SidebarProps {
	className?: string
}

export const Sidebar: FC<SidebarProps> = ({ className }) => {
	const pathname = usePathname()
	const t = useTranslations('nav')

	const sidebarList = mainNavList.map(item => (
		<Link
			key={item.title}
			href={item.link}
			className='p-2 flex flex-col items-center group'
		>
			<div className='shrink-0 w-10 h-10 flex items-center justify-center'>
				<item.icon
					size={32}
					className={clsx(
						'duration-200 group-hover:text-primary',
						pathname === item.link ? 'text-primary' : 'text-[#75747d]'
					)}
				/>
			</div>
			<span
				className={clsx(
					'font-primary-med text-xs text-center duration-200 group-hover:text-white',
					pathname === item.link ? 'text-white' : 'text-[#b5b9c8]'
				)}
			>
				{t(item.title)}
			</span>
		</Link>
	))

	return (
		<Media greaterThanOrEqual='lg'>
			<div className={clsx(className, 'py-6 px-2')}>
				<div className='flex flex-col items-center gap-4'>{sidebarList}</div>
			</div>
		</Media>
	)
}
