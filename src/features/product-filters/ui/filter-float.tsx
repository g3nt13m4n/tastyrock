import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { Slider } from '@/shared/ui/slider/slider'

import { FilterInput } from './filter-input'

interface FilterFloatProps {
	className?: string
	id: string
}

export const FilterFloat: FC<FilterFloatProps> = ({ className, id = '' }) => {
	const float = useFilterStore(id)(state => state.float)
	const setFloat = useFilterStore(id)(state => state.setFloat)
	const [state, handleChange] = useDebounceStore<[number, number]>(float, setFloat)

	return (
		<div className={className}>
			<div className='mb-6 flex items-center gap-2'>
				<FilterInput
					type='number'
					placeholder='0.0000'
					value={state[0]?.toString() || ''}
					onChange={value => handleChange([Number(value), float[1]])}
				/>
				<div className='w-2 h-[1px] bg-[#302E3C] self-end -translate-y-[19px]'></div>
				<FilterInput
					type='number'
					placeholder='0.0001'
					value={state[1]?.toString() || ''}
					onChange={value => handleChange([float[0], Number(value)])}
				/>
			</div>
			<Slider
				step={0.0001}
				minValue={0}
				maxValue={1}
				value={state}
				onChange={value => handleChange(value as [number, number])}
			/>
		</div>
	)
}
