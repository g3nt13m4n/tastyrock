import { collectionsConfig } from '../model/data'
import { CheckboxGroup } from '@nextui-org/react'
import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { QualityType } from '@/shared/types/product'
import { Checkbox } from '@/shared/ui/checkbox/checkbox'

import cls from './product-filters.module.sass'

interface FilterCollectionProps {
	className?: string
}

export const FilterCollection: FC<FilterCollectionProps> = ({ className }) => {
	const [collections, setCollections] = useFilterStore(state => [state.collections, state.setCollections])
	const [state, handleChange] = useDebounceStore<string[]>(collections, setCollections)

	return (
		<CheckboxGroup
			value={state}
			onChange={(value: string[]) => handleChange(value as QualityType[])}
		>
			{collectionsConfig.map(item => (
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
