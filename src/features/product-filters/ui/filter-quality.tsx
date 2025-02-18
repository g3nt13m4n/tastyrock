import { qualityConfig } from '../model/data'
import { CheckboxGroup } from '@nextui-org/react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { QualityType } from '@/shared/types/product'
import { Checkbox } from '@/shared/ui/checkbox/checkbox'

import cls from './product-filters.module.sass'

interface FilterQualityProps {
	className?: string
}

export const FilterQuality: FC<FilterQualityProps> = ({ className }) => {
	const t = useTranslations()

	const quality = useFilterStore(state => state.quality)
	const setQuality = useFilterStore(state => state.setQuality)
	const [state, handleChange] = useDebounceStore<QualityType[]>(quality, setQuality)

	return (
		<CheckboxGroup
			value={state as string[]}
			onChange={(value: string[]) => handleChange(value as QualityType[])}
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
