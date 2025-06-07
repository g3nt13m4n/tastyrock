'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC } from 'react'

import IconCheck from '@/shared/assets/icons/icon-check.svg'
import { useAppResponsive } from '@/shared/lib/use-responsive'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalTradeStatusCardProps {
	className?: string
}

export const ModalTradeStatusCard: FC<ModalTradeStatusCardProps> = ({ className }) => {
	const breakpoints = useAppResponsive()

	if (!breakpoints.md)
		return (
			<div className='rounded-md px-6 py-5 bg-[#373541]'>
				<div className='font-primary-bold text-base text-white'>Код предложения #98798</div>
				<div className='mt-5 flex items-center flex-wrap gap-5'>
					<div className={clsx(cls_m.status, 'slot success-1-outlined')}>
						<IconCheck className={cls_m.status_icon} />
						<span>Принял</span>
					</div>
					<div className='font-primary-med text-[13px] text-[#a5a3b0]'>24.07.08 в 16:35</div>
				</div>
				<div className='mt-5 grid grid-cols-1 gap-2'>
					{Array(3)
						.fill('')
						.map((_, index) => (
							<div
								key={index}
								className='rounded-md p-4 flex justify-between gap-3 bg-secondary-1'
							>
								<div className='font-primary-bold text-[13px] text-white'>
									<div>Вы предлагаете:</div>
									<div className='mt-2.5 font-primary-med'>Galil AR | Secota</div>
									<div className='text-primary'>$1.697</div>
								</div>
								<div
									key={index}
									className='shrink-0 rounded-md w-[70px] h-[70px] px-1.5 py-1 bg-[#373541] flex items-center justify-center'
								>
									<Image
										src='/images/skin-knife-small-example.png'
										width={26}
										height={19}
										alt='skin'
										className='w-full max-h-full'
									/>
								</div>
							</div>
						))}
				</div>
			</div>
		)

	return (
		<div className={clsx('rounded-md px-6 py-5 bg-[#373541]', className)}>
			<div className='flex items-center justify-between gap-x-4 gap-y-2 flex-wrap'>
				<div>
					<div className={clsx(cls_m.text_common, '[&_b]:font-primary-bold [&_b]:text-[16px] [&_b]:text-white')}>
						<b>Обмен 1/7</b> (TradeBot #554879)
					</div>
					<div className='font-primary-med text-[13px] text-[#a5a3b0]'>Регистрация: 24.07.08</div>
				</div>
				<div className={clsx(cls_m.status, 'slot success-1-outlined')}>
					<IconCheck className={cls_m.status_icon} />
					<span>Принял</span>
				</div>
			</div>
			<div className='mt-5 grid grid-cols-1 gap-1'>
				<div className='rounded-md py-3 px-4 bg-secondary-1'>
					<div className='flex items-center justify-between gap-2'>
						<div className='font-primary-bold text-[13px] text-white'>Ваши предметы</div>
						<div className='font-primary-med text-[12px] text-[#a5a3b0]'>10 предметов</div>
					</div>
					<div className='mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-3'>
						{Array(14)
							.fill('')
							.map((_, index) => (
								<div
									key={index}
									className='shrink-0 rounded-md w-[47px] h-[47px] px-1.5 py-1 bg-[#373541] flex items-center justify-center'
								>
									<Image
										src='/images/skin-knife-small-example.png'
										width={26}
										height={19}
										alt='skin'
										className='w-full max-h-full'
									/>
								</div>
							))}
					</div>
				</div>
				<div className='rounded-md py-3 px-4 bg-secondary-1'>
					<div className='flex items-center justify-between gap-2'>
						<div className='font-primary-bold text-[13px] text-white'>Bot #4879014</div>
						<div className='font-primary-med text-[12px] text-[#a5a3b0]'>10 предметов</div>
					</div>
					<div className='mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-3'>
						{Array(14)
							.fill('')
							.map((_, index) => (
								<div
									key={index}
									className='shrink-0 rounded-md w-[47px] h-[47px] px-1.5 py-1 bg-[#373541] flex items-center justify-center'
								>
									<Image
										src='/images/skin-knife-small-example.png'
										width={26}
										height={19}
										alt='skin'
										className='w-full max-h-full'
									/>
								</div>
							))}
					</div>
				</div>
			</div>
		</div>
	)
}
