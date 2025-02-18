import { FC } from 'react'

import { Input, InputProps } from '@/shared/ui/input/input'

import cls from './product-filters.module.sass'

interface FilterPriceProps extends InputProps {}

export const FilterInput: FC<FilterPriceProps> = ({ type, label, value, onChange, ...props }) => {
	return (
		<Input
			type={type}
			theme='theme-1'
			label={label}
			outline
			value={value}
			onChange={onChange}
			{...props}
			classNames={{
				base: cls.input_base,
				inputWrapper: cls.input_wrapper,
				input: cls.input,
				label: cls.input_label
			}}
		/>
	)
}
