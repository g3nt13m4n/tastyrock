import { useTranslations } from 'next-intl'

import { useFilterStore } from '@/entities/filters/model/store'

import IconNotFound from '@/shared/assets/icons/icon-not-found.svg'
import Button from '@/shared/ui/button/button'
import { ScreenMessage } from '@/shared/ui/screen-message/screen-message'

import cls from './products-list.module.sass'

export const ProductsNotFound = ({ id = '' }: { id?: string }) => {
	const t = useTranslations()
	const resetFilters = useFilterStore(id)(state => state.resetFilters)
	return (
		<ScreenMessage
			icon={<IconNotFound className='text-[#62616C]' />}
			title={t('system_messages.products_not_found.title')}
			description={t('system_messages.products_not_found.description')}
			actionBar={
				<Button
					theme='primary-outline'
					classNames={{
						base: cls.screen_message_button
					}}
					onPress={resetFilters}
				>
					{t('filters.reset.full')}
				</Button>
			}
		/>
	)
}
