import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { AccountApiKey } from '@/features/account-settings/ui/account-api-key'
import { AccountSellerLink } from '@/features/account-settings/ui/account-seller-link'
import { AccountSteamID } from '@/features/account-settings/ui/account-steam-id'
import { AccountTradeLink } from '@/features/account-settings/ui/account-trade-link'

import cls_acc from '@/shared/styles/account.module.sass'

import cls from './account-general.module.sass'

interface AccountGeneralProps {
	className?: string
}

export const AccountGeneral: FC<AccountGeneralProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls_acc.container, cls_acc.container_inner, className)}>
			<h2 className={cls_acc.container_title}>{t('account.general.title')}</h2>
			<div className='mt-[30px] md:mt-5 grid grid-cols-1 gap-2 lg:gap-5'>
				<AccountTradeLink />
				<AccountApiKey />
				<AccountSellerLink />
				<AccountSteamID />
			</div>
		</div>
	)
}
