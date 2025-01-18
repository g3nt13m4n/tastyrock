'use client'

import Button from '../../../shared/ui/Button/Button'
import { useDebounceFn } from 'ahooks'
import clsx from 'clsx'
import { FC, useState } from 'react'

import IconRefresh from '@/shared/assets/icons/icon-refresh.svg'

import cls from './RefreshButton.module.sass'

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
			onClick={debouncedHandleClick}
			className={clsx(cls.base, className, isActive && cls._active)}
		>
			<IconRefresh />
		</Button>
	)
}
