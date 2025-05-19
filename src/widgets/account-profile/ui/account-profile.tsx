'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC } from 'react'

import { AccountStatCard } from '@/entities/account-stat-card/ui/account-stat-card/account-stat-card'
import { SubcriptionCard } from '@/entities/subscription-card/ui/subscription-card'

import { useAppResponsive } from '@/shared/lib/use-responsive'
import cls_acc from '@/shared/styles/account.module.sass'
import Button from '@/shared/ui/button/button'

import cls from './account-profile.module.sass'

interface AccountProfileProps {
	className?: string
}

export const AccountProfile: FC<AccountProfileProps> = ({ className }) => {
	const t = useTranslations()
	const breakpoints = useAppResponsive()
	return (
		<div className={clsx(cls_acc.container, 'p-1.5 flex gap-1 md:flex-col md:gap-6 md:p-5', className)}>
			<div className='grow py-6 px-[30px] min-w-0 3xl:p-4 md:p-0'>
				<h2 className={cls_acc.container_title}>{t('account.profile.title')}</h2>
				<div className='mt-[28px] grid grid-cols-[100px_auto] gap-[30px] md:mt-5 md:gap-5'>
					<div className='shrink-0 rounded-[6px] w-[100px] h-[100px] overflow-hidden'>
						<Image
							src={'/images/avatar-2.png'}
							alt='avatar'
							width={100}
							height={100}
							className='w-full h-full object-cover object-center'
						/>
					</div>
					<div className='min-w-0'>
						<div className='font-primary-bold text-base text-white truncate leading-none'>Danger Bowers</div>
						<div className='mt-2 text-sm'>
							<span className='font-primary-med text-secondary-3'>{t('labels.registration')}:</span>{' '}
							<span className='font-primary-bold text-white'>13.05.2026</span>
						</div>
						<Button
							theme={breakpoints.lg ? 'secondary-1-primary' : 'secondary-3-primary'}
							classNames={{ base: 'mt-5 rounded-[6px] h-[36px] px-4 font-primary-bold text-sm' }}
						>
							{t('account.profile.change_avatar')}
						</Button>
					</div>
				</div>
			</div>
			<div className='flex flex-col gap-1 md:grid md:grid-cols-2 md:gap-6'>
				<AccountStatCard
					value={'10%'}
					label={t('labels.commision')}
					className={clsx(cls.stat)}
				/>
				<AccountStatCard
					value={'890'}
					label={t('trade.trade_count')}
					className={clsx(cls.stat)}
				/>
			</div>
			<SubcriptionCard className='min-w-[190px]' />
		</div>
	)
}
