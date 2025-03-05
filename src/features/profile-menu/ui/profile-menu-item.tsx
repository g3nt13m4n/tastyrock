import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { IProfileNavItem } from '@/entities/profile-nav/model/types'

import cls from './profile-menu.module.sass'

interface ProfileMenuItemProps extends Omit<IProfileNavItem, 'type' | 'src'> {
	className?: string
}

export const ProfileMenuItem: FC<ProfileMenuItemProps> = ({ className, icon: Icon, label }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.item, className)}>
			<div className={cls.item_icon}>
				<Icon />
			</div>
			<div className={cls.item_label}>{t(label)}</div>
		</div>
	)
}
