'use client'

import clsx from 'clsx'
import { FC, useState } from 'react'

import { Input } from '@/shared/ui/input/input'
import cls_m from '@/shared/ui/modal/modal.module.sass'

import cls from './modal-two-factor.module.sass'

interface ModalTwoFactorEmailProps {
	className?: string
}

export const ModalTwoFactorEmail: FC<ModalTwoFactorEmailProps> = ({ className }) => {
	const [value, setValue] = useState('')
	return (
		<div className={clsx(className)}>
			<h3 className={cls.subtitle}>
				<b>1.</b> Введите код подтверждения электронной почты
			</h3>
			<p className={clsx(cls_m.text_common, 'mt-7 md:mt-4')}>
				Мы отправили проверочный код на ваш электронный адрес <span className='text-primary'>ost***@gmail.com</span>{' '}
				Пожалуйста, введите проверочный код ниже
			</p>
			<Input
				value={value}
				onChange={setValue}
				theme='theme-1'
				label={<div className='font-primary-med text-center text-white'>Введите код</div>}
				classNames={{
					base: clsx(cls_m.input, cls_m.theme_1, 'mt-10 md:mt-5 mx-auto max-w-[220px] text-center'),
					inputWrapper: cls_m.input_wrapper,
					label: 'w-full',
					input: clsx(cls_m.input_input, 'text-center')
				}}
			/>
		</div>
	)
}
