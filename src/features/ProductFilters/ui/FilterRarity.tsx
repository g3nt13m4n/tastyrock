import { rarityConfig } from '../model/data'
import { CheckboxGroup } from '@nextui-org/react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/Filters/model/store'
import { FilterRarityType } from '@/entities/Filters/model/types'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'

interface FilterRarityProps {
	className?: string
}

export const FilterRarity: FC<FilterRarityProps> = ({ className }) => {
	const t = useTranslations()

	const raritry = useFilterStore(state => state.rarity)
	const setRarity = useFilterStore(state => state.setRarity)

	return (
		<CheckboxGroup
			value={raritry as string[]}
			onChange={(value: string[]) => setRarity(value as FilterRarityType[])}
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
