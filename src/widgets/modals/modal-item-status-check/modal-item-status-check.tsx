'use client'

import { Divider } from '@heroui/react'
import clsx from 'clsx'
import { FC, useState } from 'react'

import IconSearch from '@/shared/assets/icons/icon-search.svg'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalItemStatusCheckProps {
	className?: string
}

export const ModalItemStatusCheck: FC<ModalItemStatusCheckProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [value, setValue] = useState('')
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Проверка статуса предмета
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[580px] 2sm:max-w-[380px]',
					body: 'flex items-center justify-center center gap-0 overflow-hidden p-0'
				}}
			>
				<div className='px-10 pb-5 md:px-5'>
					<h2 className={clsx(cls_m.title_common, 'mt-1 w-full')}>Проверка статуса предмета</h2>
					<p className={clsx(cls_m.text_common, 'mt-7 md:mt-3')}>
						Введите название предмета в поле ниже, чтобы проверить текущий статус предмета.
					</p>
					<div className='mt-4 w-full flex items-center gap-2'>
						<Input
							value={value}
							onChange={setValue}
							theme='theme-1'
							classNames={{
								base: clsx(cls_m.input, cls_m.theme_1, 'grow'),
								inputWrapper: cls_m.input_wrapper,
								input: cls_m.input_input
							}}
							endContent={<IconSearch className={cls_m.input_icon} />}
							placeholder='Поиск'
						/>
						<Button
							theme='primary'
							classNames={{ base: clsx(cls_m.btn, cls_m._small, 'px-4') }}
						>
							Проверить
						</Button>
					</div>
				</div>
				<div className='min-h-[220px]'></div>
				<Divider className='bg-bg' />
				<div className='w-full px-10 py-5 md:p-4 flex items-center justify-between flex-wrap gap-2 font-primary-med text-sm md:text-xs [&_a]:text-primary '>
					<a href='#'>Unavailable ›</a>
					<a href='#'>Overstock ›</a>
					<a href='#'>Высокий спрос ›</a>
					<a href='#'>Limited ›</a>
				</div>
			</AppModal>
		</>
	)
}
