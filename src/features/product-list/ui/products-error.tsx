'use client'

import { useTranslations } from 'next-intl'
import { FC } from 'react'

import IconError from '@/shared/assets/icons/icon-error.svg'
import Button from '@/shared/ui/Button/Button'
import { ScreenMessage } from '@/shared/ui/screen-message/screen-message'

import cls from './products-list.module.sass'

interface ProductsErrorProps {
	error: Error
}

export const ProductsError: FC<ProductsErrorProps> = ({ error }) => {
	console.log('error: ', error)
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
					onClick={() => window.location.reload()}
				>
					{t('labels.refresh_page')}
				</Button>
			}
		/>
	)
}
