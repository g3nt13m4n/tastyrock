import Button from '../button/button'
import clsx from 'clsx'
import { FC } from 'react'

import IconHeart from '@/shared/assets/icons/icon-heart.svg'

import cls from './favorite-button.module.sass'

interface FavoriteButtonProps {
	className?: string
	isActive: boolean
	setIsActive: () => void
}

export const FavoriteButton: FC<FavoriteButtonProps> = ({ className, isActive, setIsActive }) => {
	return (
		<Button
			theme='transparent'
			disableRipple
			classNames={{
				base: clsx(cls.button, isActive && cls.active, className)
			}}
			onPress={setIsActive}
		>
			<IconHeart />
		</Button>
	)
}
