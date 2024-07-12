import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'

import { IMetadata } from '@/shared/types/metadata'

export async function generateMetadata({ params: { locale } }: IMetadata) {
	const t = await getTranslations({ locale, namespace: 'About' })

	return {
		title: {
			default: t('metadata.title')
		},
		description: t('metadata.description')
	}
}

const About = () => {
	const t = useTranslations('About')
	return (
		<div>
			<h1 className='text-3xl font-bold'>{t('title')}!</h1>
		</div>
	)
}

export default About
