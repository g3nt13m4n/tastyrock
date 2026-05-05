'use client'

import IconClose from '../assets/icon-close.svg'
import IconMenu from '../assets/icon-menu.svg'
import StudioLogoPic from '../assets/studio-logo.png'
import { contactsList, navList } from '../model/data'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC, useState } from 'react'

import { LocaleLink } from '@/shared/config/i18n/navigation'

import cls from './project-preview.module.sass'

interface ProjectPreviewProps {
	className?: string
}

export const ProjectPreview: FC<ProjectPreviewProps> = ({ className }) => {
	const t = useTranslations()

	const [open, setOpen] = useState(false)

	return (
		<div className={clsx(cls.base, className)}>
			<div className={cls.inner}>
				<Image
					src={StudioLogoPic}
					alt='1331 Digital'
					className={cls.logo}
				/>
				<div className={cls.nav}>
					{navList.map(item => (
						<LocaleLink
							key={item.label}
							href={item.url}
							className={cls.nav_link}
						>
							{t(item.label)}
						</LocaleLink>
					))}
				</div>
				<div className={cls.contacts}>
					{contactsList.map(item => (
						<a
							key={item.label}
							href={item.url}
							target='_blank'
							rel='noreferrer'
						>
							<item.icon className={cls.contacts_icon} />
						</a>
					))}
					<div className='shrink-0'>
						<IconMenu
							className={clsx(cls.btn_menu, !open && cls._active)}
							onClick={() => setOpen(true)}
						/>
						<IconClose
							className={clsx(cls.btn_menu, open && cls._active)}
							onClick={() => setOpen(false)}
						/>
					</div>
				</div>
			</div>
			<div className={clsx(cls.nav_mobile, open && cls._active)}>
				<div className={cls.nav_mobile_list}>
					{navList.map(item => (
						<LocaleLink
							key={item.label}
							href={item.url}
							className={cls.nav_link}
							onClick={() => setOpen(false)}
						>
							{t(item.label)}
						</LocaleLink>
					))}
				</div>
			</div>
		</div>
	)
}
