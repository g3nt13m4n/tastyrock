import { useFilterStore } from '../model/store'
import clsx from 'clsx'
import { FC } from 'react'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'
import { CheckboxGroup } from '@nextui-org/react'
import { rarityConfig } from '../model/config'
import { useTranslations } from 'next-intl'
import { FilterRarityType } from '../model/types'

interface FilterRarityProps {
	className?: string
}

export const FilterRarity: FC<FilterRarityProps> = ({ className }) => {

	const t = useTranslations()

	const raritry = useFilterStore(state => state.rarity)
	const setRarity = useFilterStore(state => state.setRarity)

	return <CheckboxGroup value={raritry as string[]} onChange={(value: string[]) => setRarity(value as FilterRarityType[])}>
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
}
