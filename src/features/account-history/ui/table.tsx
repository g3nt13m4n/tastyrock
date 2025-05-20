import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC } from 'react'

import IconCheck from '@/shared/assets/icons/icon-check.svg'
import IconSwap from '@/shared/assets/icons/icon-swap.svg'
import Button from '@/shared/ui/button/button'

import cls from './account-history.module.sass'

interface AccountHistoryTableProps {
	className?: string
}

export const AccountHistoryTable: FC<AccountHistoryTableProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.table, 'pl-10 pr-4 py-5 lg:p-0', className)}>
			<div className={clsx(cls.table_inner, 'scrollbar-1')}>
				<table>
					<thead>
						<tr>
							<th>{t('labels.type')}</th>
							<th>{t('labels.operation_id')}</th>
							<th>{t('labels.status')}</th>
							<th>{t('labels.details')}</th>
							<th>{t('labels.date')}</th>
							<th></th>
						</tr>
					</thead>
					<tbody>
						{Array(15)
							.fill('')
							.map((_, index) => (
								<tr key={index}>
									<td>Торговля</td>
									<td>0549804654</td>
									<td>
										<div className='flex justify-center'>
											<div className={clsx(cls.table_badge, 'inline-block mx-auto slot success-1-outlined')}>
												<IconCheck className={cls.table_badge_icon} />
												<span>{t('labels.accepted')}</span>
											</div>
										</div>
									</td>
									<td>
										<div className='flex items-center justify-center gap-2'>
											<div className={cls.table_skin}>
												<Image
													src='/images/skin-knife-small-example.png'
													alt='skin'
													width={26}
													height={19}
													className={cls.table_skin_img}
												/>
											</div>
											<IconSwap className={'w-7 h-7 shrink-0 text-[#514F5C]'} />
											<div className={cls.table_skin}>
												<Image
													src='/images/skin-knife-small-example.png'
													alt='skin'
													width={26}
													height={19}
													className={cls.table_skin_img}
												/>
											</div>
										</div>
									</td>
									<td>29.07.2024 в 18:47</td>
									<td className={cls.table_td_more}>
										<Button
											theme='transparent-primary'
											classNames={{ base: cls.table_btn_common }}
										>
											{t('labels.more')}
										</Button>
									</td>
								</tr>
							))}
					</tbody>
				</table>
			</div>
		</div>
	)
}
