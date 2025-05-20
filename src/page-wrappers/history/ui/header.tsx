'use client'

import clsx from 'clsx'
import { FC } from 'react'

import { AccountHistoryFilterStatus } from '@/features/account-history/ui/filter-status'
import { AccountHistoryFilterType } from '@/features/account-history/ui/filter-type'
import { AccountHistorySearch } from '@/features/account-history/ui/search'
import { AccountHistorySort } from '@/features/account-history/ui/sort'

import { Media } from '@/shared/ui/media/media'
import { ToolbarMobile, ToolbarMobileDivider } from '@/shared/ui/toolbar/toolbar-mobile'

interface AccountHistoryHeaderProps {
	className?: string
}

export const AccountHistoryHeader: FC<AccountHistoryHeaderProps> = ({ className }) => {
	return (
		<>
			<Media
				greaterThanOrEqual='lg'
				className={clsx('flex items-center gap-5', className)}
			>
				<AccountHistoryFilterType className='min-w-[150px]' />
				<AccountHistoryFilterStatus className='min-w-[150px]' />
				<AccountHistorySort className='min-w-[150px]' />
				<AccountHistorySearch />
			</Media>
			<Media lessThan='lg'>
				<ToolbarMobile className='flex gap-2'>
					<div className='flex items-center gap-1 flex-wrap'>
						<AccountHistoryFilterType isMobile />
						<ToolbarMobileDivider />
						<AccountHistoryFilterStatus isMobile />
						<ToolbarMobileDivider />
						<AccountHistorySort isMobile />
					</div>
					<AccountHistorySearch
						isMobile
						classNames={{ input_btn: 'ml-auto' }}
					/>
				</ToolbarMobile>
			</Media>
		</>
	)
}
