'use client'

import clsx from 'clsx'
import { FC, useState } from 'react'

import IconSearch from '@/shared/assets/icons/icon-search.svg'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalBotsListProps {
	className?: string
}

export const ModalBotsList: FC<ModalBotsListProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [value, setValue] = useState('')
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Список ботов
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[520px] 2sm:max-w-[380px]',
					body: 'px-6 pb-6 md:px-2 md:pb-4 flex items-center justify-center center gap-0 overflow-hidden'
				}}
			>
				<h2 className={clsx(cls_m.title_common, 'mt-1 w-full')}>Список ботов</h2>
				<Input
					value={value}
					onChange={setValue}
					theme='theme-1'
					classNames={{
						base: clsx(cls_m.input, cls_m.theme_1, 'mt-7 md:mt-4'),
						inputWrapper: cls_m.input_wrapper,
						input: cls_m.input_input
					}}
					endContent={<IconSearch className={cls_m.input_icon} />}
					placeholder='Поикс по ботам'
				/>
				<div className={clsx(cls_m.table, 'mt-7 h-[360px] md:h-[200px] scrollbar-1')}>
					<div className={cls_m.table_inner}>
						<table>
							<thead>
								<tr>
									<th>ID</th>
									<th>Никнейм</th>
									<th>Регистрация</th>
									<th>Уровень</th>
								</tr>
							</thead>
							<tbody>
								{Array(15)
									.fill('')
									.map((_, index) => (
										<tr key={index}>
											<td>{index + 1}</td>
											<td>
												<a
													href='#'
													className='truncate'
												>
													Calming_Catharsis
												</a>
											</td>
											<td>01.06.2025</td>
											<td>48</td>
										</tr>
									))}
							</tbody>
						</table>
					</div>
				</div>
			</AppModal>
		</>
	)
}
