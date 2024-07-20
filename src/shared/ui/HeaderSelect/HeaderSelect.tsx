import * as Select from '@radix-ui/react-select'
import clsx from 'clsx'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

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
	isOpen?: boolean
	transition?: number
}

const HeaderSelect = ({
	className,
	items,
	value,
	onChangeValue,
	isOpen = false,
	transition = 200
}: HeaderSelectProps) => {
	const [isMount, setIsMount] = useState<boolean | undefined>(isOpen)
	const [isOpening, setIsOpening] = useState<boolean>(isOpen)

	const handleToggle = (open: boolean) => {
		console.log('open: ', open)
		if (open) {
			setIsMount(true)
			setTimeout(() => {
				setIsOpening(true)
			}, 0)
		} else {
			setIsOpening(false)
			setTimeout(() => {
				setIsMount(false)
			}, transition)
		}
	}

	const clsMods = {
		[cls.content_opening]: isOpening
	}

	return (
		<div className={clsx(className)}>
			<Select.Root
				value={value.value}
				onValueChange={onChangeValue}
				onOpenChange={handleToggle}
				open={isMount}
			>
				<Select.Trigger className={cls.trigger}>
					<Select.Value asChild>
						<div className={cls.value}>
							{value.icon && (
								<div className={cls.item_icon}>
									<Image
										fill
										sizes='100%'
										src={value.icon}
										alt='ru'
									/>
								</div>
							)}
							{!value.hideLabel && <div className={cls.item_label}>{value.label}</div>}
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
						className={clsx(cls.content, clsMods)}
					>
						<Select.ScrollUpButton className={clsx(cls.scrollbtn)}>
							<ChevronUp className={cls.scrollbtn_icon} />
						</Select.ScrollUpButton>
						<Select.Viewport className={cls.viewport}>
							{items?.map(item => (
								<Select.Item
									key={item.value}
									value={item.value}
									className={clsx(cls.item, value.value === item.value && cls.item_active)}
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
