import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import { ModeSign } from './ModeSign'
import cls from './ModeSwitcher.module.sass'

interface ModeSwitcherProps {
	className?: string
	endContent?: ReactNode
}

export const ModeSwitcher: FC<ModeSwitcherProps> = ({ className, endContent }) => {
	return (
		<div className={clsx(cls.base, className, 'pl-9')}>
			<div className={clsx(cls.container, cls.back)}>
				<ModeSign type='market' />
			</div>
			<div className={clsx(cls.container, cls.front, 'gap-3')}>
				<ModeSign type='trade' />
				<div className='flex items-center gap-5'>
					<div className={cls.balance}>$85.07</div>
				</div>
			</div>
			{endContent}
		</div>
	)
}
