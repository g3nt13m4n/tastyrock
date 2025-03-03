import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import Button from '@/shared/ui/button/button'

import cls from './mobile-menu.module.sass'

interface MobileMenuProps {
	className?: string
}

export const MobileMenu: FC<MobileMenuProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.base, className)}>
			<Button
				theme='secondary-4'
				classNames={{
					base: cls.trigger
				}}
			>
				<span></span>
				<span></span>
				<span></span>
			</Button>
		</div>
	)
}
