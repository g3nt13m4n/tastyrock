'use client'

import { useTranslations } from 'next-intl'
import { FC } from 'react'

import IconError from '@/shared/assets/icons/icon-error.svg'
import Button from '@/shared/ui/button/button'
import { ScreenMessage } from '@/shared/ui/screen-message/screen-message'

import cls from './favorites.module.sass'

interface FavoritesErrorProps {
	error: Error
}

export const FavoritesError: FC<FavoritesErrorProps> = ({ error }) => {
	console.error(error)
	const t = useTranslations()
	return (
		<ScreenMessage
			icon={<IconError className='text-[#62616C]' />}
			title={t('system_messages.error.title')}
			description={t('system_messages.error.description')}
			actionBar={
				<Button
					theme='primary-outline'
					classNames={{
						base: cls.screen_message_button
					}}
					onPress={() => window.location.reload()}
				>
					{t('labels.refresh_page')}
				</Button>
			}
		/>
	)
}
