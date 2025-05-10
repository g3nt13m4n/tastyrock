import clsx from 'clsx'
import Image from 'next/image'
import { FC } from 'react'

import MonetPic from '@/shared/assets/images/dollar-monet.png'

import cls from './balance-card.module.sass'

interface BalanceCardProps {
	className?: string
}

export const BalanceCard: FC<BalanceCardProps> = ({ className }) => {
	return (
		<div className={clsx(cls.base, className)}>
			<div className={cls.inner}>
				<Image
					src={MonetPic}
					alt='balance'
					width={72}
					height={73}
					className={cls.pic}
				/>
				<div className={cls.title}>balance</div>
			</div>
		</div>
	)
}
