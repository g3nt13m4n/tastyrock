'use client'

import clsx from 'clsx'
import { FC, useState } from 'react'

import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

import { ModalSubscriptionCard } from './card'

interface ModalSubscriptionProps {
	className?: string
}

const list = [
	{
		title: 'basic',
		icon: '/images/sub-icon-basic.png',
		price: 'free',
		isCurrent: true
	},
	{
		title: 'prime',
		icon: '/images/sub-icon-prime.png',
		price: '$9'
	},
	{
		title: 'miner',
		icon: '/images/sub-icon-miner.png',
		price: '$19'
	}
]

export const ModalSubscription: FC<ModalSubscriptionProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Подписка
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[1160px] 2md:max-w-[370px]',
					body: 'px-10 pb-10 2md:px-2 2md:pb-2 flex items-center justify-center gap-0'
				}}
			>
				<h2 className={clsx(cls_m.title_big, 'uppercase')}>Выберите подписку</h2>
				<div className='mt-10 2md:mt-7 grid grid-cols-3 gap-[14px] 2md:grid-cols-1 2md:gap-2'>
					{list.map(item => (
						<ModalSubscriptionCard
							key={item.title}
							title={item.title}
							iconUrl={item.icon}
							price={item.price}
							isCurrent={item.isCurrent}
						/>
					))}
				</div>
			</AppModal>
		</>
	)
}
