'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useEffect } from 'react'

import { AccountHistoryTable } from '@/features/account-history/ui/table'

import { AccountTabTitle } from '@/entities/account-tabs/ui/account-tab-title'

import { Media } from '@/shared/ui/media/media'

import { AccountHistoryHeader } from './header'
import cls from './history.module.sass'

interface HistoryProps {
	className?: string
}

export const PageHistory: FC<HistoryProps> = ({ className }) => {
	const t = useTranslations()

	useEffect(() => {
		const layout = document.querySelector('.account-layout')
		if (layout) {
			layout.classList.add('screen-container')
		}
		return () => {
			if (layout) {
				layout.classList.remove('screen-container')
			}
		}
	}, [])

	return (
		<div className='overflow-hidden flex flex-col grow'>
			<div className='mb-5 flex flex-wrap lg:block'>
				<Media greaterThanOrEqual='lg'>
					<AccountTabTitle
						title={t('account.security.title')}
						className={cls.title}
					/>
				</Media>
				<div className='ml-auto lg:ml-0'>
					<AccountHistoryHeader />
				</div>
			</div>
			<AccountHistoryTable />
		</div>
	)
}
