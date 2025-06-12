'use client'

import clsx from 'clsx'
import { FC, useState } from 'react'

import IconAngleRight from '@/shared/assets/icons/icon-angle-right.svg'
import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

import { ModalTwoFactorActivation } from './step-activation'
import { ModalTwoFactorApp } from './step-app'
import { ModalTwoFactorBackup } from './step-backup'
import { ModalTwoFactorCode } from './step-code'
import { ModalTwoFactorEmail } from './step-email'

interface ModalTwoFactorProps {
	className?: string
}

const stepsList = [
	{
		value: 'email',
		label: 'E-mail',
		content: <ModalTwoFactorEmail />
	},
	{
		value: 'app',
		label: 'Mobile App',
		content: <ModalTwoFactorApp />
	},
	{
		value: 'activation',
		label: 'Activation',
		content: <ModalTwoFactorActivation />
	},
	{
		value: 'code',
		label: '2FA Code',
		content: <ModalTwoFactorCode />
	},
	{
		value: 'backup',
		label: 'Backup codes',
		content: <ModalTwoFactorBackup />
	}
]

export const ModalTwoFactor: FC<ModalTwoFactorProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [step, setStep] = useState(0)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Двухфакторая аутентификация
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[650px] md:max-w-[370px]',
					body: 'pt-0 px-10 pb-8 md:px-4 md:pb-3 flex items-center justify-center text-center gap-0'
				}}
			>
				<h2 className={cls_m.title_common}>Активация двухфакторной аутентификации</h2>
				<div className='mt-5 md:mt-2 rounded-md px-1.5 flex items-center flex-wrap justify-center bg-[#292731] overflow-hidden'>
					{stepsList.map((item, index, arr) => (
						<div
							key={item.value}
							className={clsx(
								'flex items-center gap-2 pr-1 font-primary-med text-sm',
								index === step ? 'text-primary' : 'text-white'
							)}
						>
							<div
								className={clsx(
									'border-b-2 md:border-none p-3 pb-2.5 md:p-2 md:pb-1.5 duration-200',
									index === step ? 'border-primary' : 'border-transparent'
								)}
							>
								{item.label}
							</div>
							{index < arr.length - 1 && <span className='text-[#736f84]'>›</span>}
						</div>
					))}
				</div>
				<div className='min-h-[380px] md:min-h-[240px] pt-10 md:pt-5'>{stepsList[step].content}</div>
				<div className='mt-3 w-full'>
					{step < stepsList.length - 1 ? (
						<Button
							theme='primary'
							classNames={{ base: clsx(cls_m.btn, cls_m._between, 'w-full px-3 justify-between uppercase') }}
							onPress={() => setStep(step + 1)}
						>
							<span>Следующий шаг</span>
							<div className='rounded-[4px] w-[30px] h-[30px] flex items-center justify-center bg-[#6B5BC9]'>
								<IconAngleRight className='w-[24px]' />
							</div>
						</Button>
					) : (
						<Button
							theme='secondary-2'
							classNames={{ base: clsx(cls_m.btn, 'w-full px-3 justify-between uppercase') }}
						>
							Сохранить файл .txt
						</Button>
					)}
				</div>
			</AppModal>
		</>
	)
}
