import clsx from 'clsx'
import { FC } from 'react'

import cls from './MarketBuyHeader.module.sass'

interface MarketBuyHeaderProps {
	className?: string
}

export const MarketBuyHeader: FC<MarketBuyHeaderProps> = ({ className }) => {
	return <div className={clsx(cls.base, className)}></div>
}
