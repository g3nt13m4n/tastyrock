import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { AccountSessionsSetting } from '@/features/account-settings/ui/account-sessions-setting'

import cls_acc from '@/shared/styles/account.module.sass'

interface AccountSessionsProps {
	className?: string
}

export const AccountSessions: FC<AccountSessionsProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls_acc.container, cls_acc.container_inner, className)}>
			<h2 className={cls_acc.container_title}>{t('account.sessions.title')}</h2>
			<div className='mt-[30px] md:mt-5'>
				<AccountSessionsSetting />
			</div>
		</div>
	)
}
