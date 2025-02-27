import { SelectProps as BaseSelectProps, Select as NSelect, SelectItem } from '@nextui-org/react'
import Image from 'next/image'
import React, { FC, Fragment } from 'react'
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
	icon?: string | React.FC<React.SVGProps<SVGSVGElement>>
	label?: string
}

type ClassnamesKeys =
	| 'base'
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

interface SelectProps extends VariantProps<typeof selectVariants>, Omit<BaseSelectProps, 'value' | 'children'> {
	className?: string
	items: ISelectItem[]
	value: ISelectItem
	onChangeValue: (value: string) => void
	classNames?: ClassnamesConfig<ClassnamesKeys>
	disableSelectorIcon?: boolean
}

const Select: FC<SelectProps> = props => {
	const { className, items, value, onChangeValue, classNames, disableSelectorIcon = false } = props

	return (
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
				listboxWrapper: [cls.listbox_wrapper, classNames?.listbox_wrapper],
				label: [cls.label, classNames?.label],
				description: ['SELECT_DESCRIPTION'],
				errorMessage: ['SELECT_ERROR_MESSAGE'],
				helperWrapper: ['SELECT_HELPER_WRAPPER'],
				mainWrapper: ['SELECT_MAIN_WRAPPER'],
				popoverContent: ['SELECT_POPOVER_CONTENT'],
				spinner: ['SELECT_SPINNER'],
				value: ['SELECT_VALUE']
			}}
			popoverProps={{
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
					wrapper: ['LISTBOX_WRAPPER'],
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
					<Fragment
						key={item.key}
						aria-label={item.data?.label}
					>
						{item.data?.icon && (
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
						<div className={cls.item_label}>{value.label}</div>
					</Fragment>
				))
			}}
		>
			{item => (
				<SelectItem
					key={item.value}
					textValue={item.label}
					aria-label={item.label}
					aria-labelledby={item.label}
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
					<span className={cls.item_label}>{item.label}</span>
				</SelectItem>
			)}
		</NSelect>
	)
}

export default Select
