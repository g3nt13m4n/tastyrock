import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import cls from './ProductFilters.module.sass'
import { Slider } from '@/shared/ui/Slider/Slider'
import { useFilterStore } from '../model/store'
import { FilterInput } from './FilterInput'

interface FilterPriceProps {
	className?: string
}

export const FilterPrice: FC<FilterPriceProps> = ({ className }) => {
	const t = useTranslations()
	const price = useFilterStore(state => state.price)
	const setPrice = useFilterStore(state => state.setPrice)
	return <div className={clsx(cls.base, className)}>
		<div className='mb-6 flex items-center gap-2'>
			<FilterInput value={price[0].toString()} onChange={value => setPrice([Number(value), price[1]])} />
			<div className='w-2 h-[1px] bg-[#302E3C]'></div>
			<FilterInput value={price[1].toString()} onChange={value => setPrice([price[0], Number(value)])} />
		</div>
		<Slider
			minValue={0}
			maxValue={70000}
			value={price}
			onChange={value => setPrice(value as [number, number])}
		/>
	</div>
}
