import { IProfileNavItem } from '../model/types'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import cls from './header-profile.module.sass'

interface HeaderProfileNavItemProps extends Omit<IProfileNavItem, 'type' | 'src'> {
	className?: string
}

export const HeaderProfileNavItem: FC<HeaderProfileNavItemProps> = ({ className, icon: Icon, label }) => {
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
