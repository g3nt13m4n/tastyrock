import { OverlayPlacement } from '@nextui-org/aria-utils'
import { Popover as NPopover, PopoverContent, PopoverTrigger } from '@nextui-org/react'
import clsx from 'clsx'
import { FC, ReactNode, useState } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './popover.module.sass'

const popoverVariants = tv({
	variants: {
		theme: {
			['theme-1']: cls.theme_1
		}
	}
})

type ClassnamesKeys = 'base' | 'content' | 'trigger'

interface PopoverProps extends VariantProps<typeof popoverVariants> {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	children: ReactNode
	content: ReactNode
	placement?: OverlayPlacement
	offset?: number
	action?: 'click' | 'hover'
	triggerScaleOnOpen?: boolean
}

export const Popover: FC<PopoverProps> = ({
	children,
	content,
	action = 'hover',
	triggerScaleOnOpen = false,
	...props
}) => {
	const [isOpen, setIsOpen] = useState(false)

	return (
		<NPopover
			isOpen={isOpen}
			onOpenChange={isOpen => setIsOpen(isOpen)}
			placement={props.placement}
			offset={props.offset}
			showArrow={true}
			triggerScaleOnOpen={triggerScaleOnOpen}
			classNames={{
				base: [cls.base, popoverVariants(props), props.classNames?.base],
				content: [cls.content, props.classNames?.content]
			}}
		>
			<PopoverTrigger
				onMouseEnter={() => action === 'hover' && setIsOpen(true)}
				onMouseLeave={() => action === 'hover' && setIsOpen(false)}
				className={clsx(cls.trigger, props.classNames?.trigger)}
			>
				{children}
			</PopoverTrigger>
			<PopoverContent>{content}</PopoverContent>
		</NPopover>
	)
}
