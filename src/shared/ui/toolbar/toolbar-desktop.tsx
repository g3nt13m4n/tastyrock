import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import cls from './toolbar.module.sass'

interface ToolbarDesktopProps {
	className?: string
	children: ReactNode
}

export const ToolbarDesktop: FC<ToolbarDesktopProps> = ({ className, children }) => {
	return <div className={clsx(cls.base, className)}>{children}</div>
}
