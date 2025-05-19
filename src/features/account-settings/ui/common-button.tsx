import clsx from 'clsx'
import { forwardRef } from 'react'

import Button from '@/shared/ui/button/button'

import cls from './account-settings.module.sass'

interface CommonButtonProps {
	className?: string
	onClick?: () => void
	label?: string
}

export const CommonButton = forwardRef<HTMLButtonElement, CommonButtonProps>(({ className, onClick, label }, ref) => {
	return (
		<Button
			ref={ref}
			theme='transparent-primary'
			classNames={{ base: clsx(cls.btn_common, className) }}
			onPress={onClick}
		>
			{label}
		</Button>
	)
})

CommonButton.displayName = 'CommonButton'
