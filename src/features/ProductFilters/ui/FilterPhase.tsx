import { phaseConfig } from '../model/data'
import { CheckboxGroup } from '@nextui-org/react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/Filters/model/store'

import { QualityType } from '@/shared/types/product'
import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'

interface FilterPhaseProps {
	className?: string
}

export const FilterPhase: FC<FilterPhaseProps> = ({ className }) => {
	const t = useTranslations()

	const phase = useFilterStore(state => state.phase)
	const setPhase = useFilterStore(state => state.setPhase)

	return (
		<CheckboxGroup
			value={phase as string[]}
			onChange={(value: string[]) => setPhase(value as QualityType[])}
		>
			{phaseConfig.map(item => (
				<Checkbox
					key={item}
					value={item}
					label={item}
					classNames={{
						base: [cls.checkbox_base, cls._selected],
						label: [cls.checkbox_label]
					}}
				>
					{item}
				</Checkbox>
			))}
		</CheckboxGroup>
	)
}
