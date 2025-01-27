import { Checkbox as NCheckbox } from '@nextui-org/react'
import { FC, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './Checkbox.module.sass'

export const checkboxVariants = tv({
	variants: {
		theme: {
			['theme-1']: cls.theme_1
		}
	},
	defaultVariants: {
		theme: 'theme-1'
	}
})

type ClassnamesKeys = 'base' | 'label' | 'wrapper' | 'icon'

interface CheckboxProps extends VariantProps<typeof checkboxVariants> {
	children?: ReactNode
	label: string
	isSelected: boolean
	isRequired?: boolean
	isDisabled?: boolean
	isReadOnly?: boolean
	isInvalid?: boolean
	classNames?: ClassnamesConfig<ClassnamesKeys>
	onChange: (isSelected: boolean) => void
}

export const Checkbox: FC<CheckboxProps> = props => {
	const { children, label, isSelected, onChange, classNames } = props
	return (
		<NCheckbox
			aria-label={label}
			isSelected={isSelected}
			onValueChange={onChange}
			classNames={{
				base: [cls.base, classNames?.base, checkboxVariants(props), 'BASE'],
				label: [cls.label, classNames?.label, 'LABEL'],
				wrapper: [cls.wrapper, classNames?.wrapper, 'WRAPPER'],
				icon: [cls.icon, classNames?.icon, 'ICON']
			}}
		>
			{children}
		</NCheckbox>
	)
}
