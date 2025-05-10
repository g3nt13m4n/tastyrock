import { Spinner } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { ProductFilters } from '@/features/product-filters/ui/product-filters'

import IconArrowRight from '@/shared/assets/icons/icon-arrow-right.svg'
import IconSwap from '@/shared/assets/icons/icon-swap.svg'
import Button from '@/shared/ui/button/button'

import cls from './trade-bar.module.sass'

interface TradeBarProps {
	className?: string
	filtersId: string
}

export const TradeBar: FC<TradeBarProps> = ({ className, filtersId }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.base, className)}>
			<div className='bg-bg-2 rounded-[6px]'>
				<Button
					theme='primary'
					classNames={{ base: 'rounded-[6px] w-full h-[46px] px-3' }}
				>
					<IconSwap className='shrink-0 w-5 h-5' />
					<span className='font-primary-bold text-sm uppercase'>{t('trade.to_trade')}</span>
				</Button>
				<div className='p-2.5 text-center'>
					<div className='font-primary-med text-xs text-secondary-3'>{t('trade.balance_after_trade')}</div>
					<div className='font-primary-bold text-lg text-white'>$ 9.700</div>
				</div>
			</div>
			<div className='my-5 px-2.5 flex items-center justify-center gap-2 text-white'>
				<Spinner
					variant='simple'
					color='white'
					className={clsx(cls.spinner, 'shrink-0 w-4 h-4')}
				/>
				<span className='font-primary-med text-[13px]'>{t('trade.trade')} #65498740</span>
				<IconArrowRight className='shrink-0 w-5 h-5' />
			</div>
			<ProductFilters
				className={cls.filters}
				filtersId={filtersId}
			/>
		</div>
	)
}
