import clsx from 'clsx'
import { forwardRef } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import Button from '@/shared/ui/button/button'

import cls from './account-settings.module.sass'

interface ClearButtonProps {
	className?: string
	onClick?: () => void
	isDisabled?: boolean
}

export const ClearButton = forwardRef<HTMLButtonElement, ClearButtonProps>(
	({ className, onClick, isDisabled }, ref) => {
		return (
			<Button
				ref={ref}
				isDisabled={isDisabled}
				theme='secondary-3'
				classNames={{ base: clsx(cls.btn_square, className) }}
				onPress={onClick}
			>
				<IconClose className={cls.btn_square_icon} />
			</Button>
		)
	}
)

ClearButton.displayName = 'ClearButton'
