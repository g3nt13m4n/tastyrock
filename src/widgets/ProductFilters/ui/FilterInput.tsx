import { FC, ReactNode } from 'react'

import { Input } from '@/shared/ui/Input/Input'

import cls from './ProductFilters.module.sass'

interface FilterPriceProps {
	className?: string
	value: string
	onChange: (value: string) => void
	label?: ReactNode
}

export const FilterInput: FC<FilterPriceProps> = ({ label, value, onChange }) => {
	return (
		<Input
			theme='theme-1'
			label={label}
			outline
			value={value}
			onChange={onChange}
			classNames={{
				base: cls.input_base,
				inputWrapper: cls.input_wrapper,
				input: cls.input,
				label: cls.input_label
			}}
		/>
	)
}
