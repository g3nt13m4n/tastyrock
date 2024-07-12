import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import { IMetadata } from '@/shared/types/metadata'

export async function generateMetadata({ params: { locale } }: IMetadata) {
	const t = await getTranslations({ locale, namespace: 'Store' })

	return {
		title: {
			default: t('metadata.title')
		},
		description: t('metadata.description')
	}
}

const Page = () => {
	const t = useTranslations('Store')
	return (
		<div>
			<Suspense fallback={<div>Loading...</div>}>
				<h1 className='text-3xl font-bold'>{t('title')}</h1>
			</Suspense>
		</div>
	)
}

export default Page
