import { FC } from 'react'

import cls from './ProductFilters.module.sass'
import { Input } from '@/shared/ui/Input/Input'

interface FilterPriceProps {
	className?: string
  value: string
  onChange: (value: string) => void
}

export const FilterInput: FC<FilterPriceProps> = ({ value, onChange }) => {
	return <Input theme='theme-1' outline value={value} onChange={onChange} classNames={{
    inputWrapper: cls.input_wrapper,
    input: cls.input
  }} />
}
