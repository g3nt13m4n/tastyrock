import { Input as NextInput, InputProps as NextInputProps } from '@heroui/react'
import { ReactNode, forwardRef } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './input.module.sass'

const inputVariants = tv({
	variants: {
		theme: {
			['theme-1']: cls.theme_1
		},
		outline: {
			true: cls.outline
		}
	},
	defaultVariants: {
		outline: false,
		theme: 'theme-1'
	}
})

type ValidationError = string | string[]

interface ValidationResult {
	isInvalid: boolean
	validationErrors: string[]
	validationDetails: ValidityState
}

type ClassnamesKeys =
	| 'base'
	| 'mainWrapper'
	| 'innerWrapper'
	| 'inputWrapper'
	| 'input'
	| 'label'
	| 'description'
	| 'errorMessage'
	| 'helperWrapper'

export interface InputProps extends VariantProps<typeof inputVariants>, Omit<NextInputProps, 'onChange' | 'value'> {
	type?: string
	label?: ReactNode
	labelPlacement?: 'inside' | 'outside' | 'outside-left'
	value: string
	onChange: (value: string) => void
	placeholder?: string
	description?: ReactNode
	validate?: (value: string) => ValidationError | true | null | undefined
	isInvalid?: boolean
	errorMessage?: ReactNode | ((v: ValidationResult) => ReactNode)
	startContent?: ReactNode
	endContent?: ReactNode
	isReadOnly?: boolean
	isDisabled?: boolean
	classNames?: ClassnamesConfig<ClassnamesKeys>
	step?: string | number
}

export const Input = forwardRef<HTMLDivElement, InputProps>((props, ref) => {
	const {
		type = 'text',
		label,
		labelPlacement = 'outside-left',
		value,
		onChange,
		placeholder,
		description,
		validate,
		isInvalid,
		errorMessage,
		startContent,
		endContent,
		isReadOnly,
		isDisabled,
		step,
		classNames
	} = props

	return (
		<NextInput
			type={type}
			baseRef={ref}
			label={label}
			labelPlacement={labelPlacement}
			value={value}
			onValueChange={onChange}
			placeholder={placeholder}
			description={description}
			startContent={startContent}
			endContent={endContent}
			validate={validate}
			isInvalid={isInvalid}
			errorMessage={errorMessage}
			isReadOnly={isReadOnly}
			isDisabled={isDisabled}
			step={step}
			classNames={{
				base: [cls.base, inputVariants(props), cls[labelPlacement], classNames?.base],
				mainWrapper: [cls.main_wrapper, classNames?.mainWrapper],
				innerWrapper: [cls.inner_wrapper, classNames?.innerWrapper],
				inputWrapper: [cls.input_wrapper, classNames?.inputWrapper],
				input: [cls.input, classNames?.input],
				label: [cls.label, classNames?.label],
				description: [cls.description, classNames?.description],
				errorMessage: [cls.error_message, classNames?.errorMessage],
				helperWrapper: [cls.helper_wrapper, classNames?.helperWrapper]
			}}
		/>
	)
})

Input.displayName = 'Input'
