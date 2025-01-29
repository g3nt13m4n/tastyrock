import { useFilterStore } from '../model/store'
import clsx from 'clsx'
import { FC } from 'react'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'
import { CheckboxGroup } from '@nextui-org/react'
import { qualityConfig } from '../model/config'
import { QualityType } from '@/shared/types/product'
import { useTranslations } from 'next-intl'

interface FilterQualityProps {
	className?: string
}

export const FilterQuality: FC<FilterQualityProps> = ({ className }) => {

	const t = useTranslations()

	const quality = useFilterStore(state => state.quality)
	const setQuality = useFilterStore(state => state.setQuality)

	return <CheckboxGroup value={quality as string[]} onChange={(value: string[]) => setQuality(value as QualityType[])}>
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
}
