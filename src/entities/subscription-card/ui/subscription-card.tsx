'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import Button from '@/shared/ui/button/button'

import cls from './subscription-card.module.sass'

interface PrimeCardProps {
	className?: string
}

export const SubcriptionCard: FC<PrimeCardProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.base, className)}>
			<div className={cls.inner}>
				<div className={cls.title}>prime</div>
				<div className={clsx(cls.subtitle, 'mt-2')}>{t('subscription.subscription')}</div>
				<div className='mt-7'>
					<div className={clsx(cls.status, cls._success)}>• {t('subscription.status.active')}</div>
					<div className={clsx(cls.remain, 'mt-2.5')}>
						{t('subscription.remain')}: <span className='text-white'> 25 {t('labels.days')}</span>
					</div>
				</div>
				<Button
					theme={'secondary-1-danger'}
					classNames={{ base: clsx(cls.btn, 'mt-8') }}
				>
					{t('labels.disable')}
				</Button>
			</div>
		</div>
	)
}
