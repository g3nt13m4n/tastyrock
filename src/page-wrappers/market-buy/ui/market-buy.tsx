'use client'

import { marketApi } from '../services/market-api'
import { useQuery } from '@tanstack/react-query'
import clsx from 'clsx'
import { FC, useCallback } from 'react'

import { MarketBuyHeader } from '@/widgets/MarketBuyHeader/ui/MarketBuyHeader'
import { MarketBuyList } from '@/widgets/MarketBuyList/ui/MarketBuyList'

import { ProductFilters } from '@/features/ProductFilters/ui/ProductFilters'

import cls from './Market.module.sass'

const PageMarketBuy: FC = () => {
	const { data, error, isFetching, isLoading, refetch } = useQuery({
		queryKey: ['market', 'products'],
		queryFn: marketApi.getProducts
	})

	const handleRefetch = useCallback(() => {
		refetch()
	}, [refetch])

	if (error || !data) return <div>{JSON.stringify(error)}</div>

	return (
		<div className={clsx(cls.page, 'screen-container')}>
			<MarketBuyHeader
				onRefetch={handleRefetch}
				className={cls.header}
			/>
			<ProductFilters className={cls.filters} />
			<div className={clsx(cls.list, 'overflow-y-auto scrollbar-1')}>
				<MarketBuyList
					products={data}
					isFetching={isFetching || isLoading}
				/>
			</div>
		</div>
	)
}

export default PageMarketBuy
