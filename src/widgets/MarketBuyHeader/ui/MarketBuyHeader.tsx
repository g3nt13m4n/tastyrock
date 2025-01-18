import clsx from 'clsx'
import { FC, useState } from 'react'

import { RefreshButton } from '@/entities/RefreshButton/ui/RefreshButton'

import cls from './MarketBuyHeader.module.sass'

interface MarketBuyHeaderProps {
	className?: string
	onRefetch?: () => void
}

export const MarketBuyHeader: FC<MarketBuyHeaderProps> = ({ className, onRefetch }) => {
	const [active, setActive] = useState(false)

	return (
		<div
			className={clsx(cls.base, className)}
			onClick={() => setActive(!active)}
		>
			<RefreshButton onClick={onRefetch} />
		</div>
	)
}
