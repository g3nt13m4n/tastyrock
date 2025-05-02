'use client'

import clsx from 'clsx'
import { FC } from 'react'

import { SellCart } from '@/widgets/sell-cart/ui/sell-cart'
import { SellHeader } from '@/widgets/sell-header/ui/sell-header'

import { SellInventoryList } from '@/features/product-list/ui/sell-inventory-list'

import cls from './sell.module.sass'

const PRODUCT_SORT_ID: string = 'sell-product-sort'
const SELL_SORT_ID: string = 'sell-sort'

const PageSell: FC = () => (
	<div className={clsx(cls.page, 'screen-container')}>
		<SellHeader
			className={cls.header}
			sortId={PRODUCT_SORT_ID}
		/>
		<div className={clsx(cls.list, 'scrollbar-1')}>
			<SellInventoryList sortId={PRODUCT_SORT_ID} />
		</div>
		<div className={cls.cart}>
			<SellCart className={clsx('pr-[14px] h-full')} />
		</div>
	</div>
)

export default PageSell
