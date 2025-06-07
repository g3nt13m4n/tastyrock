'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import IconCheck from '@/shared/assets/icons/icon-check.svg'
import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

import { ModalTradeStatusCard } from './card'

interface ModalTradeStatusProps {
	className?: string
}

export const ModalTradeStatus: FC<ModalTradeStatusProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Статус обмена
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[550px] md:max-w-[370px] max-h-[600px] md:max-h-[470px] overflow-hidden',
					body: 'pt-0 pl-8 pr-4 pb-8 md:px-5 md:pb-7 flex flex-col justify-center gap-0 overflow-hidden'
				}}
			>
				<div className='mt-1 flex items-center gap-x-4 gap-y-2 flex-wrap'>
					<h2 className={cls_m.title_common}>Торговля #487987440</h2>
					<div className={clsx(cls_m.status, 'slot success-1-outlined')}>
						<IconCheck className={cls_m.status_icon} />
						<span>Принял</span>
					</div>
				</div>
				<div className='mt-4 border border-[#3D3B47] rounded-md py-4 px-6 flex items-center justify-between gap-4 bg-bg-2'>
					<div className='font-primary-heavy text-[13px] text-white uppercase'>баланс</div>
					<div className='font-primary-bold text-[13px] text-primary'>+ $4.78</div>
				</div>
				<div className='mt-4 overflow-y-auto pr-4 scrollbar-1 grid grid-cols-1 gap-4'>
					<ModalTradeStatusCard />
					<ModalTradeStatusCard />
					<ModalTradeStatusCard />
					<ModalTradeStatusCard />
					<ModalTradeStatusCard />
				</div>
			</AppModal>
		</>
	)
}
