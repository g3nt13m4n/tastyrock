import { IStepItem } from '../model/types'
import clsx from 'clsx'
import { FC } from 'react'

import IconCheck from '@/shared/assets/icons/icon-check.svg'
import IconRefresh from '@/shared/assets/icons/icon-refresh.svg'

import cls from './steps.module.sass'

interface StepsProps {
	className?: string
	items: IStepItem[]
}

export const Steps: FC<StepsProps> = ({ items, className }) => {
	return (
		<div className={clsx(cls.base, className)}>
			{items.map(item => (
				<div
					className={cls.item}
					key={item.id}
				>
					<div
						className={clsx(
							cls.item_indicator,
							item.status === 'done' && cls._done,
							item.status === 'current' && cls._current
						)}
					>
						{item.status === 'done' && <IconCheck />}
						{item.status === 'current' && <IconRefresh />}
					</div>
					<div className={clsx(cls.item_content, item.status === 'current' && cls._current)}>{item.content}</div>
				</div>
			))}
		</div>
	)
}
