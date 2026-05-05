'use client'

import { InputOtp } from '@heroui/react'
import clsx from 'clsx'
import { FC } from 'react'

import cls_m from '@/shared/ui/modal/modal.module.sass'

import cls from './modal-two-factor.module.sass'

interface ModalTwoFactorBackupProps {
	className?: string
}

export const ModalTwoFactorBackup: FC<ModalTwoFactorBackupProps> = ({ className }) => {
	return (
		<div className={clsx(className)}>
			<h3 className={cls.subtitle}>Скопируйте и сохраните личный 2FA код</h3>
			<div className='mt-10 md:mt-5 border border-[#393644] p-5 bg-[#2F2D38] font-normal text-xs text-white text-left break-all'>
				123
			</div>
		</div>
	)
}
