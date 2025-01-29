import { useFilterStore } from '../model/store'
import { FC, useEffect } from 'react'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'
import { CheckboxGroup } from '@nextui-org/react'
import { useTranslations } from 'next-intl'
import { typesConfig } from '../model/data'

interface FilterTypeProps {
	className?: string
}


export const FilterType: FC<FilterTypeProps> = ({ className }) => {

	const t = useTranslations()
	const type = useFilterStore(state => state.type)
	const setType = useFilterStore(state => state.setType)

	return <CheckboxGroup value={type} onChange={(value) => setType(value)}>
		{typesConfig.map(item => (
				<Checkbox
					key={item.key}
					value={item.value.toString()}
					label={t('filters.type.' + item.key)}
					classNames={{
						base: [cls.checkbox_base, cls._selected],
						label: [cls.checkbox_label]
					}}
				>
					{t('filters.type.' + item.key)}
				</Checkbox>
		))}
	</CheckboxGroup>
}
