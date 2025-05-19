import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { AccountKYCSetting } from '@/features/account-settings/ui/account-kyc-setting'
import { AccountSteamGuard } from '@/features/account-settings/ui/account-steam-guard'
import { AccountTwoFactor } from '@/features/account-settings/ui/account-two-factor'

import cls_acc from '@/shared/styles/account.module.sass'

interface AccountAuthSettingsProps {
	className?: string
}

export const AccountAuthSettings: FC<AccountAuthSettingsProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls_acc.container, cls_acc.container_inner, className)}>
			<h2 className={cls_acc.container_title}>{t('account.auth.title')}</h2>
			<div className='mt-[30px] md:mt-5 grid grid-cols-1 gap-2 lg:gap-5'>
				<AccountSteamGuard />
				<AccountTwoFactor />
				<AccountKYCSetting />
			</div>
		</div>
	)
}
