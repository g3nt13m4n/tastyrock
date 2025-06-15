import clsx from 'clsx'
import { FC } from 'react'

import IconTriangleDown from '@/shared/assets/icons/icon-triangle-down.svg'

import cls from './float-line.module.sass'

interface FloatLineProps {
	className?: string
	value: number
}

export const FloatLine: FC<FloatLineProps> = ({ className, value }) => {
	return (
		<div className={clsx(cls.base, className)}>
			<IconTriangleDown
				className={clsx(cls.icon)}
				style={{ left: `${value * 100}%` }}
			/>
			<div className={cls.line}>
				<div className='bg-[#2F6CA5]'></div>
				<div className='bg-[#64A52F]'></div>
				<div className='bg-[#D7BB36]'></div>
				<div className='bg-[#FB8F3F]'></div>
				<div className='bg-[#FB3F5E]'></div>
			</div>
		</div>
	)
}
