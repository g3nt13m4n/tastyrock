import { Radio } from '@heroui/react'
import { FC, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './radio.module.sass'

const radioVariants = tv({
	variants: {
		theme: {
			['default']: cls.theme_default,
			['tab']: cls.theme_tab
		}
	},
	defaultVariants: {
		theme: 'tab'
	}
})

type ClassnamesKeys = 'base' | 'wrapper' | 'labelWrapper' | 'label' | 'control' | 'description'

interface RadioProps extends VariantProps<typeof radioVariants> {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	children: ReactNode
	value: string
	isDisabled?: boolean
	isInvalid?: boolean
	isRequired?: boolean
	isReadOnly?: boolean
}

export const AppRadio: FC<RadioProps> = props => {
	const { children, classNames, ...otherProps } = props
	return (
		<Radio
			classNames={{
				base: [cls.base, radioVariants(props), classNames?.base],
				wrapper: [cls.wrapper, classNames?.wrapper],
				label: [cls.label, classNames?.label],
				labelWrapper: [cls.labelWrapper, classNames?.labelWrapper],
				control: [cls.control, classNames?.control],
				description: [cls.description, classNames?.description],
				hiddenInput: [cls.hiddenInput]
			}}
			{...otherProps}
		>
			{children}
		</Radio>
	)
}
