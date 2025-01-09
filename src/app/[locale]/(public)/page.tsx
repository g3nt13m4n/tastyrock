import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import { MarketBuyList } from '@/widgets/MarketBuyList/ui/MarketBuyList'

import { apiUrl } from '@/shared/const/api'
import { IMetadata } from '@/shared/types/metadata'
import { IProductItem } from '@/shared/types/product'

export async function generateMetadata({ params: { locale } }: IMetadata) {
	const t = await getTranslations({ locale, namespace: 'Store' })

	return {
		title: {
			default: t('metadata.title')
		},
		description: t('metadata.description')
	}
}

export default async function Page() {
	const data = await fetch(`${apiUrl}/market_buy`)
	const products = (await data.json()) as IProductItem[]

	return (
		<div>
			<Suspense fallback={<div>Loading...</div>}>
				<MarketBuyList products={products} />
			</Suspense>
		</div>
	)
}
