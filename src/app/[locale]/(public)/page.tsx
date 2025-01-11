import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import { apiUrl } from '@/shared/const/api'
import { IMetadata } from '@/shared/types/metadata'
import { IProductItem } from '@/shared/types/product'

import PageMarketBuy from '@/page-wrappers/market-buy/ui/market-buy'
import MarketBuy from '@/page-wrappers/market-buy/ui/market-buy'

export async function generateMetadata({ params: { locale } }: IMetadata) {
	const t = await getTranslations({ locale, namespace: 'Store' })

	return {
		title: {
			default: t('metadata.title')
		},
		description: t('metadata.description')
	}
}

export const revalidate = 60

export default async function Page() {
	const data = await fetch(`${apiUrl}/market_buy`, {
		next: { revalidate: revalidate }
	})
	const products = (await data.json()) as IProductItem[]

	return <PageMarketBuy products={products} />
}
