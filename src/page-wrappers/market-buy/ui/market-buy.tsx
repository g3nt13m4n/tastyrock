import clsx from 'clsx'
import { FC } from 'react'

import { MarketBuyHeader } from '@/widgets/MarketBuyHeader/ui/MarketBuyHeader'

import { ProductFilters } from '@/features/product-filters/ui/product-filters'
import { ProductsList } from '@/features/product-list/ui/products-list'

import cls from './Market.module.sass'

const PageMarketBuy: FC = () => {
	return (
		<div className={clsx(cls.page, 'screen-container')}>
			<MarketBuyHeader className={cls.header} />
			<ProductFilters className={cls.filters} />
			<ProductsList className={clsx(cls.list, 'overflow-y-auto scrollbar-1')} />
		</div>
	)
}

export default PageMarketBuy
