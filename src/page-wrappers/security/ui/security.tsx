import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { AccountAuthSettings } from '@/widgets/account-auth-settings/ui/account-auth-settings'
import { AccountSessions } from '@/widgets/account-sessions/ui/account-sessions'

import { AccountTabTitle } from '@/entities/account-tabs/ui/account-tab-title'

import cls from './security.module.sass'

interface SettingsProps {
	className?: string
}

export const PageSecurity: FC<SettingsProps> = ({ className }) => {
	const t = useTranslations()

	return (
		<div>
			<AccountTabTitle title={t('account.security.title')} />
			<div className={cls.grid}>
				<div>
					<AccountAuthSettings />
				</div>
				<div>
					<AccountSessions />
				</div>
			</div>
		</div>
	)
}
