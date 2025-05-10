'use client'

import { Tab } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { SellCart } from '@/widgets/sell-cart/ui/sell-cart'
import { SellHeader } from '@/widgets/sell-header/ui/sell-header'

import { SellInventoryList } from '@/features/product-list/ui/sell-inventory-list'

import { Media } from '@/shared/ui/media/media'
import { Tabs } from '@/shared/ui/tabs/tabs'

import cls from './sell.module.sass'

const PRODUCT_SORT_ID: string = 'sell-product-sort'
const SELL_SORT_ID: string = 'sell-sort'

const PageSell: FC = () => {
	const t = useTranslations()
	return (
		<>
			<Media
				greaterThanOrEqual='lg'
				className={clsx(cls.page, 'screen-container')}
			>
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
			</Media>
			<Media
				lessThan='lg'
				className={clsx(cls.page, 'screen-container')}
			>
				<Tabs
					ariaLabel='sell-tabs'
					classNames={{
						base: cls.tabs,
						tabList: cls.tab_list,
						tab: cls.tab,
						tabContent: cls.tab_content,
						panel: cls.panel
					}}
				>
					<Tab title={t('labels.my_inventory')}>
						<SellHeader
							className={cls.header}
							sortId={PRODUCT_SORT_ID}
						/>
						<div className={clsx(cls.list, 'scrollbar-1')}>
							<SellInventoryList sortId={PRODUCT_SORT_ID} />
						</div>
					</Tab>
					<Tab title={t('sell.sell_list')}>
						<div className={cls.cart}>
							<SellCart className={clsx('h-full')} />
						</div>
					</Tab>
				</Tabs>
			</Media>
		</>
	)
}

export default PageSell
