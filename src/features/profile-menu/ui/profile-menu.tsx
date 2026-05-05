'use client'

import { Popover, PopoverContent, PopoverTrigger } from '@heroui/react'
import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'
import React from 'react'

import { profileNavList } from '@/entities/profile-nav/model/navigation'

import IconAngleDown from '@/shared/assets/icons/icon-angle-down.svg'
import { LocaleLink } from '@/shared/config/i18n/navigation'

import { ProfileMenuItem } from './profile-menu-item'
import cls from './profile-menu.module.sass'

interface HeaderProfileProps {
	className?: string
}

export const HeaderProfile: FC<HeaderProfileProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	const navList = profileNavList.map(item => {
		if (item.type === 'modal') {
			return (
				<ProfileMenuItem
					key={item.src}
					label={item.label}
					icon={item.icon}
					onClick={() => setIsOpen(false)}
				/>
			)
		}
		return (
			<LocaleLink
				onClick={() => setIsOpen(false)}
				href={item.src}
				key={item.src}
			>
				<ProfileMenuItem
					label={item.label}
					icon={item.icon}
				/>
			</LocaleLink>
		)
	})

	return (
		<Popover
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			placement={'bottom'}
			offset={10}
			classNames={{
				base: [cls.base]
			}}
		>
			<PopoverTrigger>
				<div className={clsx(cls.trigger, className)}>
					<div className={cls.trigger_avatar}>
						<Image
							src='/images/avatar-1.png'
							alt='profile avatar'
							width={45}
							height={45}
						/>
					</div>
					<div className={clsx('slot secondary-1', cls.trigger_btn)}>
						<IconAngleDown className={cls.trigger_btn_icon} />
					</div>
				</div>
			</PopoverTrigger>
			<PopoverContent className={cls.content}>{navList}</PopoverContent>
		</Popover>
	)
}
