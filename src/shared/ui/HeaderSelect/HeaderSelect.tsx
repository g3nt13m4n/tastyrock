import * as Select from '@radix-ui/react-select'
import clsx from 'clsx'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Image from 'next/image'

import IconTriangleDown from '@/shared/assets/icons/icon-triangle-down.svg'

import cls from './HeaderSelect.module.sass'

export interface HeaderSelectItem {
	value: string
	label: string
	icon?: string
	hideLabel?: boolean
}

interface HeaderSelectProps {
	className?: string
	items: HeaderSelectItem[]
	value: HeaderSelectItem
	onChangeValue: (value: string) => void
}

const HeaderSelect = ({
	className,
	items,
	value,
	onChangeValue
}: HeaderSelectProps) => {
	return (
		<div className={clsx(className)}>
			<Select.Root
				value={value.value}
				onValueChange={onChangeValue}
			>
				<Select.Trigger className={cls.trigger}>
					<Select.Value asChild>
						<div className={cls.value}>
							<div className={cls.item_icon}>
								{value.icon && (
									<Image
										fill
										sizes='100%'
										src={value.icon}
										alt='ru'
									/>
								)}
							</div>
							{!value.hideLabel && (
								<div className={cls.item_label}>{value.label}</div>
							)}
						</div>
					</Select.Value>
					<Select.Icon asChild>
						<IconTriangleDown className={cls.trigger_icon} />
					</Select.Icon>
				</Select.Trigger>
				<Select.Portal>
					<Select.Content
						position='popper'
						sideOffset={8}
						align='center'
						className={cls.content}
					>
						<Select.ScrollUpButton className={clsx(cls.scrollbtn)}>
							<ChevronUp className={cls.scrollbtn_icon} />
						</Select.ScrollUpButton>
						<Select.Viewport className={cls.viewport}>
							{items?.map(item => (
								<Select.Item
									key={item.value}
									value={item.value}
									className={clsx(
										cls.item,
										value.value === item.value && cls.item_active
									)}
								>
									{item.icon && (
										<div className={cls.item_icon}>
											<Image
												fill
												sizes='100%'
												src={item.icon}
												alt='ru'
											/>
										</div>
									)}
									<Select.ItemText asChild>
										<span className={cls.item_label}>{item.label}</span>
									</Select.ItemText>
								</Select.Item>
							))}
						</Select.Viewport>
						<Select.ScrollDownButton className={clsx(cls.scrollbtn)}>
							<ChevronDown className={cls.scrollbtn_icon} />
						</Select.ScrollDownButton>
					</Select.Content>
				</Select.Portal>
			</Select.Root>
		</div>
	)
}

export default HeaderSelect
