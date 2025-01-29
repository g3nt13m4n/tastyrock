import { useFilterStore } from '../model/store'
import clsx from 'clsx'
import { FC } from 'react'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'

interface FilterQualityProps {
	className?: string
}

export const FilterQuality: FC<FilterQualityProps> = ({ className }) => {
	return <div className={clsx(cls.base, className)}></div>
}
