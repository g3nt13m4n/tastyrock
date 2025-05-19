import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, ReactNode } from 'react'

import cls_acc from '@/shared/styles/account.module.sass'

import cls from './account-stat-card.module.sass'

interface AccountStatCardProps {
	className?: string
	value?: ReactNode
	label?: ReactNode
}

export const AccountStatCard: FC<AccountStatCardProps> = ({ className, value, label }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.base, cls_acc.box, className)}>
			{value && <div className={cls.value}>{value}</div>}
			{label && <div className={cls.label}>{label}</div>}
		</div>
	)
}
