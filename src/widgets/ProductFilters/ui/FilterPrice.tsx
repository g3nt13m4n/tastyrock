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
		<div className={className}>
			<div className='flex items-center gap-2'>
				<FilterInput
					type='number'
					label={t('filters.price.priceFrom')}
					placeholder='0.00'
					value={price[0]?.toString() || ''}
					onChange={value => setPrice([value, price[1]])}
					startContent={<div className={cls.input_prefix}>$</div>}
				/>
				<div className='w-2 h-[1px] bg-[#302E3C] self-end -translate-y-[19px]'></div>
				<FilterInput
					type='number'
					label={t('filters.price.priceTo')}
					placeholder='0.00'
					value={price[1]?.toString() || ''}
					onChange={value => setPrice([price[0], value])}
					startContent={<div className={cls.input_prefix}>$</div>}
				/>
			</div>
			<div className='mt-5'>
				<Checkbox
					isSelected={withDiscount}
					label={t('filters.withDiscount')}
					onValueChange={setWithDiscount}
					classNames={{
						base: [cls.checkbox_base, cls._selected],
						label: [cls.checkbox_label]
					}}
				>
					{t('filters.withDiscount')}
				</Checkbox>
			</div>
		</div>
	)
}
