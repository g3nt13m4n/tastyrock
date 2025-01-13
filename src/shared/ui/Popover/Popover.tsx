import { OverlayPlacement } from '@nextui-org/aria-utils'
import { Button, Popover as NPopover, PopoverContent, PopoverTrigger } from '@nextui-org/react'
import clsx from 'clsx'
import { FC, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import cls from './Popover.module.sass'

const popoverVariants = tv({
	variants: {
		theme: {
			['theme-1']: cls.theme_1
		}
	}
})

interface ClassnamesConfig {
	base?: string | string[]
	content?: string | string[]
	trigger?: string | string[]
}

interface PopoverProps extends VariantProps<typeof popoverVariants> {
	classNames?: ClassnamesConfig
	children: ReactNode
	content: ReactNode
	placement?: OverlayPlacement
	offset?: number
}

export const Popover: FC<PopoverProps> = ({ children, content, ...props }) => {
	return (
		<NPopover
			placement={props.placement}
			offset={props.offset}
			showArrow={true}
			classNames={{
				base: [cls.base, popoverVariants(props), props.classNames?.base],
				content: [cls.content, props.classNames?.content]
			}}
		>
			<PopoverTrigger className={clsx(cls.trigger, props.classNames?.trigger)}>{children}</PopoverTrigger>
			<PopoverContent>{content}</PopoverContent>
		</NPopover>
	)
}
