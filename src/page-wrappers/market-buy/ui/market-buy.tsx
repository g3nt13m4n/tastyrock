import clsx from 'clsx'
import { FC } from 'react'

import { MarketBuyList } from '@/widgets/MarketBuyList/ui/MarketBuyList'

import { IProductItem } from '@/shared/types/product'

import cls from './market-buy.module.sass'

interface PageMarketBuyProps {
	products: IProductItem[]
}

const PageMarketBuy: FC<PageMarketBuyProps> = ({ products }) => {
	return <MarketBuyList products={products} />
}

export default PageMarketBuy
