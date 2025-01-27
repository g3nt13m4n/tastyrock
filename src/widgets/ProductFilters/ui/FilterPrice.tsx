import { useFilterStore } from '../model/store'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'
import { Slider } from '@/shared/ui/Slider/Slider'

import { FilterInput } from './FilterInput'
import cls from './ProductFilters.module.sass'

interface FilterPriceProps {
	className?: string
}

export const FilterPrice: FC<FilterPriceProps> = ({ className }) => {
	const t = useTranslations()
	const price = useFilterStore(state => state.price)
	const setPrice = useFilterStore(state => state.setPrice)
	const withDiscount = useFilterStore(state => state.withDiscount)
	const setWithDiscount = useFilterStore(state => state.setWithDiscount)
	return (
		<div className={clsx(cls.base, className)}>
			<div className='mb-6 flex items-center gap-2'>
				<FilterInput
					label={t('filters.priceFrom')}
					value={price[0].toString()}
					onChange={value => setPrice([Number(value), price[1]])}
				/>
				<div className='w-2 h-[1px] bg-[#302E3C] self-end -translate-y-[19px]'></div>
				<FilterInput
					label={t('filters.priceTo')}
					value={price[1].toString()}
					onChange={value => setPrice([price[0], Number(value)])}
				/>
			</div>
			<Slider
				minValue={0}
				maxValue={10000}
				value={price}
				onChange={value => setPrice(value as [number, number])}
			/>
			<Checkbox
				isSelected={withDiscount}
				label={t('filters.withDiscount')}
				onChange={setWithDiscount}
				classNames={{
					base: [cls.checkbox_base, 'mt-5'],
					label: [cls.checkbox_label]
				}}
			>
				{t('filters.withDiscount')}
			</Checkbox>
		</div>
	)
}
