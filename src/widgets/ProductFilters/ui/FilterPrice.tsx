import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import cls from './FilterPrice.module.sass'

interface FilterPriceProps {
	className?: string
}

export const FilterPrice: FC<FilterPriceProps> = ({ className }) => {
	const t = useTranslations()
	return <div className={clsx(cls.base, className)}></div>
}
