import { Tooltip as NTooltip } from '@heroui/react'
import clsx from 'clsx'
import { FC, ReactNode, useState } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './tooltip.module.sass'

const popoverVariants = tv({
	variants: {
		theme: {
			['theme-1']: cls.theme_1,
			['theme-2']: cls.theme_2
		}
	}
})

type ClassnamesKeys = 'base' | 'content' | 'trigger'

interface TooltipProps extends VariantProps<typeof popoverVariants> {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	children: ReactNode
	content: ReactNode
	placement?: 'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end'
	offset?: number
	triggerScaleOnOpen?: boolean
	delay?: number
	closeDelay?: number
	isDisabled?: boolean
}

export const Tooltip: FC<TooltipProps> = ({
	children,
	content,
	triggerScaleOnOpen = false,
	delay = 300,
	offset = 5,
	closeDelay = 100,
	isDisabled,
	...props
}) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<NTooltip
			isOpen={isOpen}
			onOpenChange={isOpen => setIsOpen(isOpen)}
			delay={delay}
			isDisabled={isDisabled}
			closeDelay={closeDelay}
			placement={props.placement}
			offset={offset}
			showArrow={true}
			triggerScaleOnOpen={triggerScaleOnOpen}
			content={content}
			classNames={{
				base: [cls.base, popoverVariants(props), props.classNames?.base],
				content: [cls.content, props.classNames?.content]
			}}
		>
			<div className={clsx(cls.trigger, props.classNames?.trigger)}>{children}</div>
		</NTooltip>
	)
}
