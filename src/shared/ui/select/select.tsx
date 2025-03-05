'use client'

import { SelectProps as BaseSelectProps, Select as NSelect, SelectItem } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC, SVGProps, useEffect, useRef, useState } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import IconTriangleDown from '@/shared/assets/icons/icon-triangle-down.svg'
import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './select.module.sass'

const selectVariants = tv({
	variants: {
		theme: {
			['theme-1']: cls.theme_1
		},
		type: {
			['type-1']: cls.type_1
		}
	},
	defaultVariants: {
		theme: 'theme-1',
		type: 'type-1'
	}
})

export interface ISelectItem {
	value: string
	icon?: string | FC<SVGProps<SVGSVGElement>>
	label?: string
}

type OverlayPlacement =
	| 'top'
	| 'top-start'
	| 'top-end'
	| 'right'
	| 'right-start'
	| 'right-end'
	| 'bottom'
	| 'bottom-start'
	| 'bottom-end'
	| 'left'
	| 'left-start'
	| 'left-end'

type ClassnamesKeys =
	| 'base'
	| 'base_wrapper'
	| 'trigger'
	| 'trigger_icon'
	| 'wrapper_inner'
	| 'listbox'
	| 'listbox_wrapper'
	| 'item'
	| 'item_icon'
	| 'item_icon_selected'
	| 'label'
	| 'popover'
	| 'content'
	| 'value'

interface SelectProps extends VariantProps<typeof selectVariants>, Omit<BaseSelectProps, 'value' | 'children'> {
	className?: string
	items: ISelectItem[]
	value: ISelectItem
	onChangeValue: (value: string) => void
	classNames?: ClassnamesConfig<ClassnamesKeys>
	disableSelectorIcon?: boolean
	disableSelectedIcon?: boolean
	disableSelectedLabel?: boolean
	withTranslation?: boolean
	placement?: OverlayPlacement
	isPopoverInContainer?: boolean
}

const Select: FC<SelectProps> = props => {
	const {
		className,
		items,
		value,
		onChangeValue,
		classNames,
		disableSelectorIcon = false,
		disableSelectedIcon = false,
		disableSelectedLabel = false,
		withTranslation = true,
		isPopoverInContainer = false
	} = props

	const t = useTranslations()
	const [update, setUpdate] = useState(false)

	const ref = useRef(null)

	useEffect(() => {
		if (ref.current) {
			setUpdate(!update)
		}
	}, [])

	return (
		<div
			ref={ref}
			className={clsx(cls.base_wrapper, classNames?.base_wrapper, isPopoverInContainer && cls._popover_width_auto)}
		>
			<NSelect
				aria-label='select'
				items={items}
				className={className}
				classNames={{
					base: [cls.base, selectVariants(props), classNames?.base],
					innerWrapper: [cls.wrapper_inner, classNames?.wrapper_inner],
					trigger: [cls.trigger, classNames?.trigger],
					selectorIcon: [cls.trigger_icon, classNames?.trigger_icon, disableSelectorIcon && 'hidden'],
					listbox: [cls.listbox, classNames?.listbox],
					listboxWrapper: [cls.listbox_wrapper, classNames?.listbox_wrapper, 'scrollbar-2'],
					label: [cls.label, classNames?.label],
					value: [cls.value, classNames?.value],
					description: ['SELECT_DESCRIPTION'],
					errorMessage: ['SELECT_ERROR_MESSAGE'],
					helperWrapper: ['SELECT_HELPER_WRAPPER'],
					mainWrapper: ['SELECT_MAIN_WRAPPER'],
					popoverContent: ['SELECT_POPOVER_CONTENT'],
					spinner: ['SELECT_SPINNER']
				}}
				popoverProps={{
					portalContainer: isPopoverInContainer ? ref.current || undefined : undefined,
					placement: 'bottom-start',
					classNames: {
						base: [cls.popover, selectVariants(props), classNames?.popover],
						content: [cls.content, classNames?.content],
						trigger: ['POPOVER_TRIGGER'],
						arrow: ['POPOVER_ARROW'],
						backdrop: ['POPOVER_BACKDROP']
					}
				}}
				listboxProps={{
					itemClasses: {
						base: [cls.item, classNames?.item],
						selectedIcon: [cls.item_icon_selected, classNames?.item_icon_selected],
						title: ['LISTBOX_TITLE'],
						shortcut: ['LISTBOX_SHORTCUT'],
						description: ['LISTBOX_DESCRIPTION']
					}
				}}
				selectedKeys={[value.value]}
				onSelectionChange={value => {
					onChangeValue(value.currentKey as string)
				}}
				selectorIcon={!disableSelectorIcon ? <IconTriangleDown /> : undefined}
				renderValue={items => {
					return items?.map(item => (
						<div
							key={item.key}
							aria-label={withTranslation ? t(item.data?.label) : item.data?.label}
							className={cls.value}
						>
							{item.data?.icon && !disableSelectedIcon && (
								<div className={cls.item_icon}>
									{typeof item.data.icon === 'string' ? (
										<Image
											fill
											sizes='100%'
											src={item.data.icon}
											alt='ru'
										/>
									) : (
										<item.data.icon />
									)}
								</div>
							)}
							{!disableSelectedLabel && (
								<div className={cls.item_label}>{withTranslation ? t(value.label) : value.label}</div>
							)}
						</div>
					))
				}}
			>
				{item => (
					<SelectItem
						key={item.value}
						textValue={item.label}
						aria-label={withTranslation ? t(item.label) : item.label}
						aria-labelledby={withTranslation ? t(item.label) : item.label}
						startContent={
							item.icon && (
								<div className={cls.item_icon}>
									{typeof item.icon === 'string' ? (
										<Image
											width={40}
											height={40}
											src={item.icon}
											alt={item.label || ''}
											className={cls.item_icon}
										/>
									) : (
										<item.icon />
									)}
								</div>
							)
						}
					>
						<span className={cls.item_label}>{withTranslation ? t(item.label) : item.label}</span>
					</SelectItem>
				)}
			</NSelect>
		</div>
	)
}

export default Select
