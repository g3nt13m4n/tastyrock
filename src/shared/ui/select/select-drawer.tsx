'use client'

import Button from '../button/button'
import { Divider, Drawer, DrawerBody, DrawerContent, DrawerHeader, useDisclosure } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC, useCallback } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import IconTriangleDown from '@/shared/assets/icons/icon-triangle-down.svg'

import cls from './select-drawer.module.sass'
import { CommonSelectProps } from './types'

const selectVariants = tv({
	variants: {
		triggerTheme: {
			['transparent']: cls.transparent,
			['secondary-2']: cls.secondary_2
		},
		drawerTheme: {
			'theme-1': cls.theme_1
		},
		type: {
			['type-1']: cls.type_1,
			['type-2']: cls.type_2
		}
	},
	defaultVariants: {
		triggerTheme: 'transparent',
		drawerTheme: 'theme-1',
		type: 'type-1'
	}
})

interface SelectDrawerProps extends CommonSelectProps, VariantProps<typeof selectVariants> {
	className?: string
}

export const SelectDrawer: FC<SelectDrawerProps> = props => {
	const {
		className,
		triggerTheme,
		type,
		drawerTheme,
		startContent,
		value,
		items,
		onChangeValue,
		withTranslation = true,
		disableSelectedIcon,
		disableSelectedLabel
	} = props
	const t = useTranslations()
	const { isOpen, onOpen, onOpenChange } = useDisclosure()

	const handleChange = useCallback(
		(value: string, onClose: () => void) => {
			onChangeValue(value)
			onClose()
		},
		[onChangeValue]
	)

	return (
		<div className={clsx(cls.base, className)}>
			<Button
				startContent={startContent}
				endContent={<IconTriangleDown className={cls.trigger_arrow} />}
				theme={triggerTheme}
				aria-label={withTranslation && value.label ? t(value.label) : value?.label}
				classNames={{
					base: [cls.trigger, selectVariants({ triggerTheme, type })]
				}}
				onPress={onOpen}
			>
				{value?.icon && !disableSelectedIcon && (
					<div className={cls.trigger_icon}>
						{typeof value.icon === 'string' ? (
							<Image
								width={30}
								height={30}
								src={value.icon}
								alt='ru'
							/>
						) : (
							<value.icon />
						)}
					</div>
				)}
				{!disableSelectedLabel && (
					<div className={cls.trigger_label}>{withTranslation && value.label ? t(value.label) : value.label}</div>
				)}
			</Button>
			<Drawer
				size='lg'
				isOpen={isOpen}
				onOpenChange={onOpenChange}
				placement='bottom'
				hideCloseButton
				classNames={{
					base: [cls.drawer, selectVariants({ drawerTheme, type })],
					header: 'p-2 flex justify-end',
					body: cls.drawer_body
				}}
			>
				<DrawerContent>
					{onClose => (
						<>
							<DrawerHeader>
								<Button
									classNames={{ base: cls.drawer_close }}
									theme='secondary-2'
									onPress={onClose}
								>
									<IconClose />
								</Button>
							</DrawerHeader>
							<DrawerBody>
								{items.map((item, i, arr) => (
									<div key={item.value}>
										<div
											aria-label={withTranslation && item.label ? t(item.label) : item.label}
											aria-labelledby={withTranslation ? t(String(item.label)) : item.label}
											className={clsx(cls.drawer_item, item.value === value?.value && cls.drawer_item_selected)}
											onClick={() => handleChange(item.value, onClose)}
										>
											{item.icon && (
												<div className={cls.drawer_item_icon}>
													{typeof item.icon === 'string' ? (
														<Image
															width={30}
															height={30}
															src={item.icon}
															alt={item.label || ''}
															className={cls.item_icon}
														/>
													) : (
														<item.icon />
													)}
												</div>
											)}
											<span className={cls.drawer_item_label}>
												{withTranslation && item.label ? t(item.label) : item.label}
											</span>
										</div>
										{i < arr.length - 1 && <Divider className='bg-bg-2' />}
									</div>
								))}
							</DrawerBody>
						</>
					)}
				</DrawerContent>
			</Drawer>
		</div>
	)
}
