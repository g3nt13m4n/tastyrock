import { SelectProps as BaseSelectProps } from '@heroui/react'
import { FC, SVGProps } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'

export interface ISelectItem {
	value: string
	icon?: string | FC<SVGProps<SVGSVGElement>>
	label?: string
}

export type OverlayPlacement =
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

export type ClassnamesKeys =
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

export interface CommonSelectProps extends Omit<BaseSelectProps, 'value' | 'children'> {
	className?: string
	items: ISelectItem[]
	value: ISelectItem
	onChangeValue: (value: string) => void
	classNames?: ClassnamesConfig<ClassnamesKeys>
	disableSelectorIcon?: boolean
	disableSelectedIcon?: boolean
	disableSelectedLabel?: boolean
	withTranslation?: boolean
}
