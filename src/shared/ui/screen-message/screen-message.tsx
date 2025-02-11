import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import cls from './screen-message.module.sass'

interface ScreenMessageProps {
	className?: string
  icon: ReactNode
  title: string
  description?: string
  actionBar?: ReactNode
}

export const ScreenMessage: FC<ScreenMessageProps> = ({
  className,
  icon,
  title,
  description,
  actionBar,
}) => {

	return (
    <div className={clsx(cls.base, className)}>
      <div className={cls.icon}>{icon}</div>
      <div>
        <div className={cls.title}>{title}</div>
        {description && <div className={cls.description}>{description}</div>}
      </div>
      {actionBar && <div className={cls.actionBar}>{actionBar}</div>}
    </div>
	)
}
