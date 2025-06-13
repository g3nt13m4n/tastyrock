import { Modes } from '../model/modes'
import { ModeType } from '../model/types'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import cls from './mode-switcher.module.sass'

interface ModeSignProps {
	className?: string
	type: ModeType
	withIcon?: boolean
}

export const ModeSign: FC<ModeSignProps> = ({ className, type, withIcon = true }) => {
	const t = useTranslations()
	const Icon = Modes[type].icon
	return (
		<div className={clsx(cls.sign, className, cls[Modes[type].theme])}>
			<div className={cls.sign_inner}>
				{withIcon && <div className={cls.sign_icon}>{Icon && <Icon />}</div>}
				<div className={cls.sign_label}>{Modes[type].label}</div>
			</div>
		</div>
	)
}
