import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { ScreenMessage } from '@/shared/ui/screen-message/screen-message'

interface FavoritesNotFoundProps {
	className?: string
}

export const FavoritesNotFound: FC<FavoritesNotFoundProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<ScreenMessage
			title={t('favorites.not_found.title')}
			description={t('favorites.not_found.description')}
		/>
	)
}
