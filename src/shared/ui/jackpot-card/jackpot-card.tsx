import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC } from 'react'

import cls from './jackpot-card.module.sass'

interface JackpotCardProps {
	className?: string
}

export const JackpotCard: FC<JackpotCardProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.base, className)}>
			<Image
				src='/images/jackpot-1.png'
				width={329}
				height={191}
				alt='speaker'
				className={cls.bg}
			/>
			<div className={cls.backdrop}></div>
			<div className={cls.content}>
				<div className={cls.title}>
					Сорви <strong>JACKPOT</strong>
				</div>
				<Image
					src='/images/m4a1s-nitro.png'
					width={170}
					height={100}
					alt='prize'
					className={cls.image}
				/>
				<div className={cls.desc}>
					<strong>Сувенирный M4A1-S</strong> | Нитро
				</div>
			</div>
		</div>
	)
}
