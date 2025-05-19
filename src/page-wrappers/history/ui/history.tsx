import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

interface HistoryProps {
	className?: string
}

export const PageHistory: FC<HistoryProps> = ({ className }) => {
	const t = useTranslations()
	return <div>History</div>
}
