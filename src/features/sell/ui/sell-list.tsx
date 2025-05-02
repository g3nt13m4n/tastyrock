import { sellList } from '../model/data'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { SellListСard } from './sell-list-card'
import cls from './sell.module.sass'

interface SellListProps {
	className?: string
}

export const SellList: FC<SellListProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.list, 'pr-2.5', className)}>
			{sellList.map(item => (
				<SellListСard
					key={item.id}
					data={item}
				/>
			))}
		</div>
	)
}
