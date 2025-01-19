'use client'

import clsx from 'clsx'
import { FC, memo } from 'react'

import { RefreshButton } from '@/entities/RefreshButton/ui/RefreshButton'
import { SearchInput } from '@/entities/SearchInput/ui/SearchInput'

import cls from './MarketBuyHeader.module.sass'

interface MarketBuyHeaderProps {
	className?: string
	onRefetch?: () => void
}

export const MarketBuyHeader: FC<MarketBuyHeaderProps> = memo(({ className, onRefetch }) => {
	return (
		<div className={clsx(cls.base, className)}>
			<div className='flex items-center gap-4'>
				<SearchInput className={cls.search} />
				<RefreshButton onClick={onRefetch} />
			</div>
		</div>
	)
})

MarketBuyHeader.displayName = 'MarketBuyHeader'
