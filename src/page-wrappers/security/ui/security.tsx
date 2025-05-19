import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

interface SettingsProps {
	className?: string
}

export const PageSecurity: FC<SettingsProps> = ({ className }) => {
	const t = useTranslations()
	return <div>Security</div>
}
