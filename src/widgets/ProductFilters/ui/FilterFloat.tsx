import { useFilterStore } from '../model/store'
import { FC } from 'react'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'
import { Slider } from '@/shared/ui/Slider/Slider'

import { FilterInput } from './FilterInput'
import cls from './ProductFilters.module.sass'

interface FilterFloatProps {
	className?: string
}

export const FilterFloat: FC<FilterFloatProps> = ({ className }) => {
	const float = useFilterStore(state => state.float)
	const setFloat = useFilterStore(state => state.setFloat)
	return (
		<div className={className}>
			<div className='mb-6 flex items-center gap-2'>
				<FilterInput
					type='number'
					placeholder='0.0000'
					value={float[0]?.toString() || ''}
					onChange={value => setFloat([Number(value), float[1]])}
				/>
				<div className='w-2 h-[1px] bg-[#302E3C] self-end -translate-y-[19px]'></div>
				<FilterInput
					type='number'
					placeholder='0.0001'
					value={float[1]?.toString() || ''}
					onChange={value => setFloat([float[0], Number(value)])}
				/>
			</div>
			<Slider
				step={0.0001}
				minValue={0}
				maxValue={1}
				value={float}
				onChange={value => setFloat(value as [number, number])}
			/>
		</div>
	)
}
