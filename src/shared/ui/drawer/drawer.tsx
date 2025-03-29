import Button from '../button/button'
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader } from '@heroui/react'
import clsx from 'clsx'
import { FC, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './drawer.module.sass'

const drawerVaritants = tv({
	variants: {
		theme: {
			['theme-1']: cls.theme_1,
			['theme-2']: cls.theme_2
		}
	},
	defaultVariants: {
		theme: 'theme-1'
	}
})

type ClassnamesKeys = 'drawer' | 'header' | 'body' | 'footer'

interface drawerProps extends VariantProps<typeof drawerVaritants> {
	isOpen: boolean
	onOpenChange: (isOpen: boolean) => void
	classNames?: ClassnamesConfig<ClassnamesKeys>
	size?: 'lg' | 'xs' | 'sm' | 'md' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | 'full'
	placement?: 'bottom' | 'top' | 'left' | 'right'
	children: ReactNode
	title?: ReactNode
	footer?: ReactNode
}

export const AppDrawer: FC<drawerProps> = props => {
	const { isOpen, onOpenChange, classNames, size = 'lg', placement = 'bottom', children, title, footer, theme } = props

	return (
		<Drawer
			isOpen={isOpen}
			onOpenChange={onOpenChange}
			size={size}
			placement={placement}
			hideCloseButton
			classNames={{
				base: clsx(cls.drawer, drawerVaritants({ theme }) || '', classNames?.drawer),
				header: clsx(cls.header, classNames?.header),
				body: clsx(cls.body, 'scrollbar-2', classNames?.body),
				footer: clsx(cls.footer, classNames?.footer)
			}}
		>
			<DrawerContent>
				{onClose => (
					<>
						<DrawerHeader>
							{title && <div className={cls.title}>{title}</div>}
							<Button
								onPress={onClose}
								theme='transparent'
								classNames={{ base: cls.close }}
							>
								<IconClose />
							</Button>
						</DrawerHeader>
						<DrawerBody>{children}</DrawerBody>
						<DrawerFooter>{footer}</DrawerFooter>
					</>
				)}
			</DrawerContent>
		</Drawer>
	)
}
