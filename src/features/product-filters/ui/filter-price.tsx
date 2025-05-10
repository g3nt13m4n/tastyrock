import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'
import { FilterPriceType } from '@/entities/filters/model/types'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { Checkbox } from '@/shared/ui/checkbox/checkbox'

import { FilterInput } from './filter-input'
import cls from './product-filters.module.sass'

interface FilterPriceProps {
	className?: string
	id: string
}

export const FilterPrice: FC<FilterPriceProps> = ({ className, id }) => {
	const t = useTranslations()
	const price = useFilterStore(id)(state => state.price)
	const setPrice = useFilterStore(id)(state => state.setPrice)
	const [state, handleChange] = useDebounceStore<FilterPriceType>(price, setPrice)
	const withDiscount = useFilterStore(id)(state => state.withDiscount)
	const setWithDiscount = useFilterStore(id)(state => state.setWithDiscount)
	const [stateWithDiscount, handleChangeWithDiscount] = useDebounceStore<boolean>(withDiscount, setWithDiscount)

	return (
		<div className={className}>
			<div className='flex items-center gap-2'>
				<FilterInput
					type='number'
					label={<div className={cls.input_label}>{t('filters.price.priceFrom')}</div>}
					placeholder='0.00'
					value={state[0]?.toString() || ''}
					onChange={value => handleChange([value, price[1]])}
					startContent={<div className={cls.input_prefix}>$</div>}
				/>
				<div className='w-2 h-[1px] bg-[#302E3C] self-end -translate-y-[19px]'></div>
				<FilterInput
					type='number'
					label={<div className={cls.input_label}>{t('filters.price.priceTo')}</div>}
					placeholder='0.00'
					value={state[1]?.toString() || ''}
					onChange={value => handleChange([price[0], value])}
					startContent={<div className={cls.input_prefix}>$</div>}
				/>
			</div>
			<div className='mt-5'>
				<Checkbox
					isSelected={stateWithDiscount}
					label={t('filters.withDiscount')}
					onValueChange={handleChangeWithDiscount}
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
