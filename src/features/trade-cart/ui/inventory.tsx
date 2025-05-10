import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { TradeCard } from '@/entities/product/ui/trade-card'

import { CartAccordion } from '@/shared/ui/cart-accordion/cart-accordion'

import { tradeCartList } from './model/inventory'
import cls from './trade-cart.module.sass'

interface TradeCartInventoryProps {
	className?: string
}

export const TradeCartInventory: FC<TradeCartInventoryProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<CartAccordion
			title={t('trade.you_offer')}
			count={tradeCartList.length}
			total='$ 9.700'
			classNames={{ base: className }}
		>
			<div className={clsx(cls.list, 'scrollbar-1')}>
				{tradeCartList.map(item => (
					<TradeCard
						key={item.id}
						data={item}
						classNames={{
							base: cls.card,
							image: cls.card_image,
							button: cls.card_btn,
							description: cls.card_desc,
							attach_list: cls.card_attach_list,
							sticker: cls.card_sticker
						}}
					/>
				))}
			</div>
		</CartAccordion>
	)
}
