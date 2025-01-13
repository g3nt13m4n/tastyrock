'use client'

import { marketApi } from '../services/market-api'
import { useQuery } from '@tanstack/react-query'
import { FC } from 'react'

import { MarketBuyHeader } from '@/widgets/MarketBuyHeader/ui/MarketBuyHeader'
import { MarketBuyList } from '@/widgets/MarketBuyList/ui/MarketBuyList'
import { MarketBuyListLoading } from '@/widgets/MarketBuyList/ui/MarketBuyListLoading'

interface PageMarketBuyProps {
	// products: IProductItem[]
}

const PageMarketBuy: FC<PageMarketBuyProps> = () => {
	const { data, error, isPending } = useQuery({ queryKey: ['market', 'products'], queryFn: marketApi.getProducts })

	if (isPending) return <MarketBuyListLoading />

	if (error || !data) return <div>{JSON.stringify(error)}</div>

	return (
		<>
			<MarketBuyHeader className='mb-[14px]' />
			<MarketBuyList products={data} />
		</>
	)
}

export default PageMarketBuy
