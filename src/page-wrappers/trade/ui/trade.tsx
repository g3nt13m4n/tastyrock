'use client'

import { Tab } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { TradeBar } from '@/widgets/trade-bar/ui/trade-bar'
import { TradeInventoryHeader } from '@/widgets/trade-inventory/ui/header'
import { TradeSiteHeader } from '@/widgets/trade-site/ui/header'

import { TradeInventoryList } from '@/features/product-list/ui/trade-inventory-list'
import { TradeSiteList } from '@/features/product-list/ui/trade-site-list'
import { TradeCartDrawer } from '@/features/trade-cart/ui/drawer'
import { TradeCartInventory } from '@/features/trade-cart/ui/inventory'
import { TradeCartSite } from '@/features/trade-cart/ui/site'

import { BalanceCard } from '@/entities/balance-card/ui/balance-card'

import { Media } from '@/shared/ui/media/media'
import { Tabs } from '@/shared/ui/tabs/tabs'

import cls from './trade.module.sass'

const FILTERS_ID = 'trade-site'
const INVENTORY_SORT_ID: string = 'trade-inventory'
const SITE_SORT_ID: string = 'trade-site'

const PageTrade: FC = () => {
	const t = useTranslations()
	return (
		<>
			<Media
				greaterThanOrEqual='lg'
				className={clsx(cls.page, 'screen-container')}
			>
				<div className={clsx(cls.column)}>
					<TradeCartInventory className={clsx(cls.cart)} />
					<TradeInventoryHeader
						sortId={INVENTORY_SORT_ID}
						className={clsx(cls.header, 'mt-[3px]')}
					/>
					<div className={clsx(cls.list_wrapper)}>
						<div className={clsx(cls.list, 'scrollbar-1')}>
							<TradeInventoryList
								sortId={INVENTORY_SORT_ID}
								additional={<BalanceCard />}
							/>
						</div>
					</div>
				</div>
				<TradeBar filtersId={FILTERS_ID} />
				<div className={clsx(cls.column)}>
					<TradeCartSite className={clsx(cls.cart)} />
					<TradeSiteHeader
						filtersId={FILTERS_ID}
						sortId={SITE_SORT_ID}
						className={clsx(cls.header, 'mt-[3px]')}
					/>
					<div className={clsx(cls.list_wrapper)}>
						<div className={clsx(cls.list, 'scrollbar-1')}>
							<TradeSiteList
								filtersId={FILTERS_ID}
								sortId={SITE_SORT_ID}
							/>
						</div>
					</div>
				</div>
			</Media>
			<Media
				lessThan='lg'
				className={clsx(cls.page, 'screen-container')}
			>
				<TradeCartDrawer className='mb-2.5' />
				<Tabs
					ariaLabel='trade-tabs'
					classNames={{
						base: cls.tabs,
						tabList: cls.tab_list,
						tab: cls.tab,
						tabContent: cls.tab_content,
						panel: cls.panel
					}}
				>
					<Tab title={t('labels.my_inventory')}>
						<TradeInventoryHeader
							sortId={INVENTORY_SORT_ID}
							className={clsx(cls.header)}
						/>
						<div className={clsx(cls.list, 'scrollbar-1')}>
							<TradeInventoryList
								sortId={INVENTORY_SORT_ID}
								additional={<BalanceCard />}
							/>
						</div>
					</Tab>
					<Tab title={t('site_name')}>
						<TradeSiteHeader
							filtersId={FILTERS_ID}
							sortId={INVENTORY_SORT_ID}
							className={clsx(cls.header)}
						/>
						<div className={clsx(cls.list, 'scrollbar-1')}>
							<TradeSiteList
								filtersId={FILTERS_ID}
								sortId={SITE_SORT_ID}
							/>
						</div>
					</Tab>
				</Tabs>
			</Media>
		</>
	)
}

export default PageTrade
