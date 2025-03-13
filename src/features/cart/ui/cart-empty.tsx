import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import IconCart from '@/shared/assets/icons/icon-cart.svg'

import cls from './cart.module.sass'

interface CartEmptyProps {
	className?: string
}

export const CartEmpty: FC<CartEmptyProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.empty, className)}>
			<IconCart className={cls.empty_icon} />
			<div className='mt-2 font-primary-bold text-lg text-center'>{t('cart.empty')}</div>
			<div className='font-primary-reg text-sm text-center'>{t('cart.empty_desc')}</div>
		</div>
	)
}
