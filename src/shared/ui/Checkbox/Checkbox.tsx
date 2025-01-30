import { Checkbox as NCheckbox, CheckboxProps as NCheckboxProps } from '@nextui-org/react'
import { FC, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './Checkbox.module.sass'

export const checkboxVariants = tv({
	variants: {
		theme: {
			['empty']: cls.theme_empty,
			['theme-1']: cls.theme_1
		}
	},
	defaultVariants: {
		theme: 'theme-1'
	}
})

type ClassnamesKeys = 'base' | 'label' | 'wrapper' | 'icon'

interface CheckboxProps extends VariantProps<typeof checkboxVariants>, Omit<NCheckboxProps, 'onChange'> {
	children?: ReactNode
	label: string
	isSelected?: boolean
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const Checkbox: FC<CheckboxProps> = props => {
	const { children, label, value, isSelected, onValueChange, classNames } = props
	return (
		<NCheckbox
			{...props}
			aria-label={label}
			isSelected={isSelected}
			onValueChange={onValueChange}
			value={value}
			classNames={{
				base: [cls.base, classNames?.base, checkboxVariants(props)],
				label: [cls.label, classNames?.label],
				wrapper: [cls.wrapper, classNames?.wrapper],
				icon: [cls.icon, classNames?.icon]
			}}
		>
			{children}
		</NCheckbox>
	)
}
