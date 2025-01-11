'use client'

import { FC } from 'react'

import { MarketBuyList } from '@/widgets/MarketBuyList/ui/MarketBuyList'

import { useQuery } from '@tanstack/react-query'
import { marketApi } from '../services/market-api'
import { MarketBuyListLoading } from '@/widgets/MarketBuyList/ui/MarketBuyListLoading'


interface PageMarketBuyProps {
	// products: IProductItem[]
}

const PageMarketBuy: FC<PageMarketBuyProps> = () => {

	const { data, error, isPending } = useQuery({queryKey: ['market', 'products'], queryFn: marketApi.getProducts})

	if (isPending) return <MarketBuyListLoading />

	if (error || !data) return <div>{JSON.stringify(error)}</div>

	return (
		<MarketBuyList products={data} />
	)
}

export default PageMarketBuy
