import { rarityConfig } from '../model/data'
import { CheckboxGroup } from '@heroui/react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'
import { FilterRarityType } from '@/entities/filters/model/types'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { Checkbox } from '@/shared/ui/checkbox/checkbox'

import cls from './product-filters.module.sass'

interface FilterRarityProps {
	className?: string
	id: string
}

export const FilterRarity: FC<FilterRarityProps> = ({ className, id = '' }) => {
	const t = useTranslations()

	const raritry = useFilterStore(id)(state => state.rarity)
	const setRarity = useFilterStore(id)(state => state.setRarity)
	const [state, handleChange] = useDebounceStore<FilterRarityType[]>(raritry, setRarity)

	return (
		<CheckboxGroup
			value={state as string[]}
			onChange={(value: string[]) => handleChange(value as FilterRarityType[])}
		>
			{rarityConfig.map(item => (
				<Checkbox
					key={item.key}
					value={item.value}
					label={t('filters.rarity.' + item.key)}
					classNames={{
						base: [cls.checkbox_base],
						label: [cls.checkbox_label, cls.rarity_label, `rarity_${item.key}`]
					}}
				>
					{t('filters.rarity.' + item.key)}
				</Checkbox>
			))}
		</CheckboxGroup>
	)
}
