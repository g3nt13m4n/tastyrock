import clsx from 'clsx'
import { forwardRef } from 'react'

import IconCheck from '@/shared/assets/icons/icon-check.svg'
import Button from '@/shared/ui/button/button'

import cls from './account-settings.module.sass'

interface ApplyButtonProps {
	className?: string
	onClick?: () => void
}

export const ApplyButton = forwardRef<HTMLButtonElement, ApplyButtonProps>(({ className, onClick }, ref) => {
	return (
		<Button
			ref={ref}
			theme='secondary-3-success'
			classNames={{ base: clsx(cls.btn_square, className) }}
			onPress={onClick}
		>
			<IconCheck className={cls.btn_square_icon} />
		</Button>
	)
})

ApplyButton.displayName = 'ApplyButton'
