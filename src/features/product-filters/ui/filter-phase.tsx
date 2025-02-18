import { phaseConfig } from '../model/data'
import { CheckboxGroup } from '@nextui-org/react'
import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { QualityType } from '@/shared/types/product'
import { Checkbox } from '@/shared/ui/checkbox/checkbox'

import cls from './product-filters.module.sass'

interface FilterPhaseProps {
	className?: string
}

export const FilterPhase: FC<FilterPhaseProps> = ({ className }) => {
	const phase = useFilterStore(state => state.phase)
	const setPhase = useFilterStore(state => state.setPhase)
	const [state, handleChange] = useDebounceStore<string[]>(phase, setPhase)

	return (
		<CheckboxGroup
			value={state}
			onChange={(value: string[]) => handleChange(value as QualityType[])}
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
