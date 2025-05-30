'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import { Steps } from '@/entities/steps/ui/steps'

import TradeOfferPic from '@/shared/assets/images/trade-offer.png'
import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalWaitingTradeOfferProps {
	className?: string
}

export const ModalWaitingTradeOffer: FC<ModalWaitingTradeOfferProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Ожидание торгового предложения
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[550px]',
					body: 'pt-4 px-[60px] pb-[60px] md:px-4 md:pb-8 flex items-center justify-center text-center gap-0'
				}}
			>
				<Image
					src={TradeOfferPic}
					width={132}
					height={148}
					alt='trade offer'
					className='max-w-[134px] w-full leading-[0]'
				/>
				<h2 className={clsx(cls_m.title_common, 'mt-10 md:mt-6')}>Ждем торгового предложения от продавца</h2>
				<p className={clsx(cls_m.text_common, 'mt-7 md:mt-4')}>
					Для современного мира внедрение современных методик требует от нас анализа распределения внутренних резервов и
					ресурсов выводы неутешительны
				</p>
				<Steps
					items={[
						{ id: '1', status: 'done', content: 'Представлены в исключительно положительном' },
						{ id: '2', status: 'current', content: 'Представлены в исключительно положительном' },
						{ id: '3', status: 'wait', content: 'Представлены в исключительно положительном' },
						{ id: '4', status: 'wait', content: 'Представлены в исключительно положительном' }
					]}
					className='mt-10 md:mt-7'
				/>
			</AppModal>
		</>
	)
}
