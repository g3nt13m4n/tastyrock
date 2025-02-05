import { qualityConfig } from '../model/data'
import { CheckboxGroup } from '@nextui-org/react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/Filters/model/store'

import { QualityType } from '@/shared/types/product'
import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'

interface FilterQualityProps {
	className?: string
}

export const FilterQuality: FC<FilterQualityProps> = ({ className }) => {
	const t = useTranslations()

	const quality = useFilterStore(state => state.quality)
	const setQuality = useFilterStore(state => state.setQuality)

	return (
		<CheckboxGroup
			value={quality as string[]}
			onChange={(value: string[]) => setQuality(value as QualityType[])}
		>
			{qualityConfig.map(item => (
				<Checkbox
					key={item}
					value={item}
					label={t('filters.quality.' + item)}
					classNames={{
						base: [cls.checkbox_base, cls._selected],
						label: [cls.checkbox_label]
					}}
				>
					{t('filters.quality.' + item)}
				</Checkbox>
			))}
		</CheckboxGroup>
	)
}
