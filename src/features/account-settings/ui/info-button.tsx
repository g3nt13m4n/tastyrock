import clsx from 'clsx'
import { forwardRef } from 'react'

import IconExclamation from '@/shared/assets/icons/icon-exclamation.svg'
import Button from '@/shared/ui/button/button'

import cls from './account-settings.module.sass'

interface InfoButtonProps {
	className?: string
	onClick?: () => void
}

export const InfoButton = forwardRef<HTMLButtonElement, InfoButtonProps>(({ className, onClick }, ref) => {
	return (
		<Button
			ref={ref}
			theme='secondary-5'
			classNames={{ base: clsx(cls.btn_square, className) }}
			onPress={onClick}
		>
			<IconExclamation className={cls.btn_square_icon} />
		</Button>
	)
})

InfoButton.displayName = 'InfoButton'
