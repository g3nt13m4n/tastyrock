'use client'

import { ButtonProps as BaseButtonProps, Ripple, Spinner, useButton } from '@nextui-org/react'
import clsx from 'clsx'
import { forwardRef } from 'react'
import React from 'react'
import { type VariantProps, tv } from 'tailwind-variants'

import { slotVariants } from '@/shared/config/ui/slot-variants'
import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './button.module.sass'

const buttonVariants = tv({
	base: slotVariants.base,
	variants: {
		...slotVariants.variants,
		contentTheme: {
			['danger-1']: cls.content_danger_1
		}
	}
})

type ClassnamesKeys = 'base'

interface ButtonProps extends BaseButtonProps, VariantProps<typeof buttonVariants> {
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
	const {
		domRef,
		children,
		spinnerSize,
		spinner = (
			<Spinner
				color='current'
				size={spinnerSize}
			/>
		),
		spinnerPlacement,
		startContent,
		endContent,
		isLoading,
		disableRipple,
		getButtonProps,
		getRippleProps
	} = useButton({
		ref,
		...props
	})

	const { ripples, onClear } = getRippleProps()

	const { theme } = props

	return (
		<button
			ref={domRef}
			{...getButtonProps()}
			className={clsx(buttonVariants(props), cls.base, cls[theme || ''], props?.classNames?.base)}
		>
			{startContent}
			{isLoading && spinnerPlacement === 'start' && spinner}
			{children}
			{isLoading && spinnerPlacement === 'end' && spinner}
			{endContent}
			{!disableRipple && (
				<Ripple
					ripples={ripples}
					onClear={onClear}
				/>
			)}
		</button>
	)
})

Button.displayName = 'Button'

export default Button
