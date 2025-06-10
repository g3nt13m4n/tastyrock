import clsx from 'clsx'
import Image from 'next/image'
import { FC } from 'react'

import Button from '@/shared/ui/button/button'
import cls_m from '@/shared/ui/modal/modal.module.sass'

import cls from './modal-subscription.module.sass'

interface ModalSubscriptionCardProps {
	className?: string
	title: string
	iconUrl: string
	price: string
	isCurrent?: boolean
}

export const ModalSubscriptionCard: FC<ModalSubscriptionCardProps> = ({
	className,
	title,
	iconUrl,
	price,
	isCurrent
}) => {
	return (
		<div className={clsx('rounded-md py-5 px-6 flex flex-col bg-bg-2', className)}>
			<div className='flex items-start gap-4'>
				<Image
					src={iconUrl}
					width={48}
					height={48}
					alt='icon'
					className='shrink-0 w-12 h-12'
				/>
				<div>
					<div className='font-primary-heavy text-base text-white uppercase'>{title}</div>
					<p className='font-primary-med text-[13px] text-[#87868d]'>
						Для основных задач, таких как покупка, продажа и обмен предметами.
					</p>
				</div>
			</div>
			<div className={clsx(cls.card_list, 'mt-5 mb-3 grow flex flex-col gap-1')}>
				<div className={cls.card_item}>
					<span>Комиссия за продажу</span>
					<span>7%</span>
				</div>
				<div className={cls.card_item}>
					<span>Комиссия за торговлю</span>
					<span>5%</span>
				</div>
				<div className={cls.card_item}>
					<span>Скидка на TastyRock</span>
					<span>1-2%</span>
				</div>
				<div className={cls.card_item}>
					<span>Источники для продажи</span>
					<span>Бесплатно</span>
				</div>
			</div>
			<div className='mt-auto'>
				<div className='flex items-center gap-4 text-center'>
					<div>
						<div className='font-primary-bold text-[21px] text-primary uppercase leading-none'>{price}</div>
						<div className='font-primary-med text-[13px] text-white'>В месяц</div>
					</div>
					<Button
						theme={isCurrent ? 'primary-outline' : 'primary'}
						classNames={{ base: clsx(cls_m.btn, 'grow px-4 uppercase') }}
					>
						{isCurrent ? 'Ваш тариф' : 'Приобрести подписку'}
					</Button>
				</div>
				<Button
					theme='secondary-6-outlined'
					classNames={{ base: clsx(cls_m.btn, cls_m._small, 'mt-4 w-full px-3') }}
				>
					Подробнее о подписке ›
				</Button>
			</div>
		</div>
	)
}
