import clsx from 'clsx'
import { FC } from 'react'

interface AccountTabTitleProps {
	className?: string
	title: string
}

export const AccountTabTitle: FC<AccountTabTitleProps> = ({ className, title }) => {
	return <h1 className={clsx('mb-9 font-bold text-2xl text-white', className)}>{title}</h1>
}
