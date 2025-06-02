'use client'

import { Divider, RadioGroup } from '@heroui/react'
import clsx from 'clsx'
import { FC, useState } from 'react'

import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'
import { AppRadio } from '@/shared/ui/radio/radio'

interface ModalVisualSettingsProps {
	className?: string
}

export const ModalVisualSettings: FC<ModalVisualSettingsProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [value, setValue] = useState('')
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Визуальные настройки
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[660px] 2sm:max-w-[380px]',
					body: 'flex items-center justify-center center gap-0 overflow-hidden p-0'
				}}
			>
				<h2 className={clsx(cls_m.title_common, 'mt-1 px-10 md:px-5 w-full')}>Визуальные настройки</h2>
				<div className='w-full px-10 py-7 md:p-5'>
					<h3 className={cls_m.subtitle}>Размер карточек</h3>
					<p className={clsx(cls_m.text_common)}>Размер карточек предметов в вашем и TastyRock инвентарях</p>
					<RadioGroup
						name='card-measure'
						classNames={{
							base: 'mt-5 md:mt-3',
							wrapper: 'flex flex-row items-center flex-wrap gap-x-5 gap-y-2 font-primary-med text-[15px]'
						}}
						defaultValue={'default'}
					>
						<AppRadio
							theme='default'
							value='default'
							classNames={{
								base: 'flex items-center gap-2'
							}}
						>
							Большие
						</AppRadio>
						<AppRadio
							theme='default'
							value='small'
							classNames={{
								base: 'flex items-center gap-2'
							}}
						>
							Маленькие
						</AppRadio>
					</RadioGroup>
				</div>
				<Divider className='bg-bg' />
				<div className='w-full px-10 py-7 md:p-5 '>
					<h3 className={cls_m.subtitle}>Высокий спрос на карточках</h3>
					<p className={clsx(cls_m.text_common)}>
						Иконка высокого спроса на маленькой карточке в вашем и TastyRock инвентарях
					</p>
					<RadioGroup
						name='high-demand'
						classNames={{
							base: 'mt-5 md:mt-3',
							wrapper: 'flex flex-row items-center flex-wrap gap-x-5 gap-y-2 font-primary-med text-[15px]'
						}}
						defaultValue={'show'}
					>
						<AppRadio
							theme='default'
							value='hide'
							classNames={{
								base: 'flex items-center gap-2'
							}}
						>
							Скрывать
						</AppRadio>
						<AppRadio
							theme='default'
							value='show'
							classNames={{
								base: 'flex items-center gap-2'
							}}
						>
							Показывать
						</AppRadio>
					</RadioGroup>
				</div>
			</AppModal>
		</>
	)
}
