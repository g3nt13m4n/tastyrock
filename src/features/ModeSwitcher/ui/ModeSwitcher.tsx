import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import IconPlus from '@/shared/assets/icons/icon-plus.svg'
import Button from '@/shared/ui/Button/Button'

import { ModeSign } from './ModeSign'
import cls from './ModeSwitcher.module.sass'

interface ModeSwitcherProps {
	className?: string
}

export const ModeSwitcher: FC<ModeSwitcherProps> = ({ className }) => {
	return (
		<div className={clsx(cls.base, className, 'pl-9')}>
			<div className={clsx(cls.container, cls.back)}>
				<ModeSign type='trade' />
			</div>
			<div className={clsx(cls.container, cls.front, 'gap-3')}>
				<ModeSign type='market' />
				<div className='flex items-center gap-5'>
					<div className={cls.balance}>$85.07</div>
				</div>
				<Button
					theme='primary'
					classNames={{
						base: [cls.balance_btn, 'ml-3']
					}}
				>
					<IconPlus className={cls.balance_btn_icon} />
				</Button>
			</div>
		</div>
	)
}
