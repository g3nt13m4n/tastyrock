'use client'

import clsx from 'clsx'
import { FC } from 'react'

import { MarketBuyHeader } from '@/widgets/market-buy-header/ui/market-buy-header'

import { ProductFilters } from '@/features/product-filters/ui/product-filters'
import { ProductsList } from '@/features/product-list/ui/products-list'

import { Media } from '@/shared/ui/media/media'

import cls from './market.module.sass'

const SORT_ID: string = 'market-product-sort'

const PageMarketBuy: FC = () => {
	return (
		<div className={clsx(cls.page, 'screen-container')}>
			<MarketBuyHeader
				className={cls.header}
				sortId={SORT_ID}
			/>
			<ProductFilters className={cls.filters} />
			<ProductsList
				className={clsx(cls.list, 'overflow-y-auto scrollbar-1')}
				sortId={SORT_ID}
			/>
		</div>
	)
}

export default PageMarketBuy
