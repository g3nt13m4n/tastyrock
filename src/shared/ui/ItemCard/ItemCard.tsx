import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import cls from './ItemCard.module.sass'

interface ItemCardProps {
	className?: string
}

export const ItemCard: FC<ItemCardProps> = ({ className }) => {
	const t = useTranslations()
	return <div className={clsx(cls.base, className)}></div>
}
