'use client'

import { InputOtp } from '@heroui/react'
import clsx from 'clsx'
import { FC } from 'react'

import cls_m from '@/shared/ui/modal/modal.module.sass'

import cls from './modal-two-factor.module.sass'

interface ModalTwoFactorCodeProps {
	className?: string
}

export const ModalTwoFactorCode: FC<ModalTwoFactorCodeProps> = ({ className }) => {
	return (
		<div className={clsx(className)}>
			<h3 className={cls.subtitle}>
				<b>4.</b> Введите код Google 2FA
			</h3>

			<p className={clsx(cls_m.text_common, 'mt-7 md:mt-5')}>
				Пожалуйста, введите код 2FA, указанный в вашем мобильном приложении ниже.
			</p>
			<div className='mt-10 md:mt-5'>
				<div className='font-primary-med text-sm text-white'>Введите код</div>
				<InputOtp
					length={6}
					classNames={{
						base: 'mx-auto',
						caret: 'bg-white',
						segment: 'border border-[#403D4D] w-10 h-10 bg-[#292731] data-[active=true]:bg-[#3a3746]'
					}}
				/>
			</div>
		</div>
	)
}
