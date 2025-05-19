import clsx from 'clsx'
import { forwardRef } from 'react'

import IconEdit from '@/shared/assets/icons/icon-edit.svg'
import Button from '@/shared/ui/button/button'

import cls from './account-settings.module.sass'

interface EditButtonProps {
	className?: string
	onClick?: () => void
}

export const EditButton = forwardRef<HTMLButtonElement, EditButtonProps>(({ className, onClick }, ref) => {
	return (
		<Button
			ref={ref}
			theme='secondary-3-primary'
			classNames={{ base: clsx(cls.btn_square, className) }}
			onPress={onClick}
		>
			<IconEdit className={cls.btn_square_icon} />
		</Button>
	)
})

EditButton.displayName = 'EditButton'
