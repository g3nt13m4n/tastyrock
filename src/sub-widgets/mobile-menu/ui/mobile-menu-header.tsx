import Image from 'next/image'
import { FC } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import Button from '@/shared/ui/button/button'

import cls from './mobile-menu.module.sass'

interface MobileMenuHeaderProps {
	className?: string
	onClose: () => void
}

export const MobileMenuHeader: FC<MobileMenuHeaderProps> = ({ className, onClose }) => {
	return (
		<div className='flex items-center gap-3'>
			<Button
				onPress={onClose}
				theme='secondary-4'
				classNames={{
					base: cls.trigger
				}}
			>
				<IconClose />
			</Button>
			<Image
				src='/logo.png'
				width={156}
				height={37}
				alt='TastyRock logotype'
				className={cls.logo}
			/>
		</div>
	)
}
