import { typesConfig } from '../model/data'
import { useFilterStore } from '../model/store'
import { CheckboxGroup } from '@nextui-org/react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'

interface FilterTypeProps {
	className?: string
}

export const FilterType: FC<FilterTypeProps> = ({ className }) => {
	const t = useTranslations()
	const type = useFilterStore(state => state.type)
	const setType = useFilterStore(state => state.setType)

	return (
		<CheckboxGroup
			value={type}
			onChange={value => setType(value)}
		>
			{typesConfig.map(item => {
				return (
					<Checkbox
						key={item.key}
						value={item.value}
						label={t('filters.type.' + item.key)}
						classNames={{
							base: [cls.checkbox_base, cls._selected],
							label: [cls.checkbox_label]
						}}
					>
						{t('filters.type.' + item.key)}
					</Checkbox>
				)
			})}
		</CheckboxGroup>
	)
}
