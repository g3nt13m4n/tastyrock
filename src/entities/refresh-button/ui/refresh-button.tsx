'use client'

import { useDebounceFn } from 'ahooks'
import clsx from 'clsx'
import { FC, useState } from 'react'

import IconRefresh from '@/shared/assets/icons/icon-refresh.svg'
import Button from '@/shared/ui/button/button'

import cls from './refresh-button.module.sass'

interface RefreshButtonProps {
	className?: string
	onClick?: () => void
	animationDelay?: number
	debounceTime?: number
}

export const RefreshButton: FC<RefreshButtonProps> = ({
	onClick,
	animationDelay = 500,
	debounceTime = 100,
	className
}) => {
	const [isActive, setIsActive] = useState(false)

	const { run: debouncedHandleClick } = useDebounceFn(
		() => {
			onClick?.()
			setIsActive(true)
			setTimeout(() => setIsActive(false), animationDelay)
		},
		{ wait: debounceTime }
	)

	return (
		<Button
			onPress={debouncedHandleClick}
			className={clsx(cls.base, className, isActive && cls._active)}
		>
			<IconRefresh />
		</Button>
	)
}
