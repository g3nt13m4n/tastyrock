'use client'

import { profileNavList } from '../model/navigation'
import { Popover, PopoverContent, PopoverTrigger } from '@nextui-org/react'
import clsx from 'clsx'
import Image from 'next/image'
import { FC } from 'react'
import React from 'react'

import IconAngleDown from '@/shared/assets/icons/icon-angle-down.svg'
import { Link } from '@/shared/config/i18n/navigation'

import cls from './HeaderProfile.module.sass'
import { HeaderProfileNavItem } from './HeaderProfileNavItem'

interface HeaderProfileProps {
	className?: string
}

export const HeaderProfile: FC<HeaderProfileProps> = ({ className }) => {
	const navList = profileNavList.map(item => {
		if (item.type === 'modal') {
			return (
				<HeaderProfileNavItem
					key={item.src}
					label={item.label}
					icon={item.icon}
				/>
			)
		}
		return (
			<Link
				href={item.src}
				key={item.src}
			>
				<HeaderProfileNavItem
					label={item.label}
					icon={item.icon}
				/>
			</Link>
		)
	})

	return (
		<Popover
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
