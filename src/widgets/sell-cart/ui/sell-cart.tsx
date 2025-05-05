import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useSellStore } from '@/features/sell/model/store'
import { SellList } from '@/features/sell/ui/sell-list'

import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconRocket from '@/shared/assets/icons/icon-rocket.svg'
import Button from '@/shared/ui/button/button'
import { Media } from '@/shared/ui/media/media'

import cls from './sell-cart.module.sass'

interface SellCartProps {
	className?: string
}

export const SellCart: FC<SellCartProps> = ({ className }) => {
	const t = useTranslations()
	const mode = useSellStore(state => state.mode)
	return (
		<div className={clsx(cls.base, className)}>
			<Media greaterThanOrEqual='lg'>
				<div className={cls.header}>
					<IconCart className={cls.header_icon} />
					<div className={cls.header_title}>{t('sell.title')}</div>
				</div>
			</Media>
			<div className={clsx(cls.list, 'pr-2.5 scrollbar-1')}>
				<div className={clsx(cls.list_inner, 'scrollbar-1')}>
					<SellList />
				</div>
			</div>
			<div className={cls.footer}>
				<div className='flex justify-between gap-4'>
					<div>
						<div className={clsx(cls.footer_label, 'text-white')}>{t('sell.total_amount')}</div>
						<div className={cls.footer_value}>$ 58.900</div>
					</div>
					<div className='text-right'>
						<div className={cls.footer_label}>{t('sell.crediting')}</div>
						<div className={clsx(cls.footer_value, 'text-primary')}>$ 12.800</div>
					</div>
				</div>
				<div className='mt-5 lg:mt-2.5'>
					{mode === 'default' ? (
						<Button
							theme='primary'
							classNames={{ base: cls.footer_btn }}
						>
							{t('sell.to_sell')}
						</Button>
					) : (
						<Button
							theme='success-1'
							classNames={{ base: cls.footer_btn }}
						>
							<IconRocket className={cls.footer_btn_icon} />
							<span>{t('sell.to_sell_instant')}</span>
						</Button>
					)}
					<Button
						theme='danger-2'
						classNames={{ base: clsx(cls.footer_btn, 'mt-2.5') }}
					>
						{t('sell.remove_from_sell')}
					</Button>
				</div>
			</div>
		</div>
	)
}
