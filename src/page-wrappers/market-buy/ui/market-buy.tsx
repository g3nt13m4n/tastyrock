'use client'

import { marketApi } from '../services/market-api'
import { useQuery } from '@tanstack/react-query'
import { FC } from 'react'

import { MarketBuyHeader } from '@/widgets/MarketBuyHeader/ui/MarketBuyHeader'
import { MarketBuyList } from '@/widgets/MarketBuyList/ui/MarketBuyList'

interface PageMarketBuyProps {
	// products: IProductItem[]
}

const PageMarketBuy: FC<PageMarketBuyProps> = () => {
	const { data, error, isFetching, isLoading, refetch } = useQuery({
		queryKey: ['market', 'products'],
		queryFn: marketApi.getProducts
	})

	const handleRefetch = () => {
		refetch({ cancelRefetch: true })
	}

	if (error || !data) return <div>{JSON.stringify(error)}</div>

	return (
		<>
			<MarketBuyHeader
				onRefetch={handleRefetch}
				className='mb-[14px]'
			/>
			<MarketBuyList
				products={data}
				isFetching={isFetching || isLoading}
			/>
		</>
	)
}

export default PageMarketBuy
