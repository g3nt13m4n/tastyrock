import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { AccountSettingCommon } from '@/features/account-settings/ui/account-setting-common'

import cls_acc from '@/shared/styles/account.module.sass'

import cls from './account-contacts.module.sass'

interface AccountContactsProps {
	className?: string
}

export const AccountContacts: FC<AccountContactsProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls_acc.container, cls_acc.container_inner, className)}>
			<h2 className={cls_acc.container_title}>{t('account.contacts.title')}</h2>
			<div className='mt-[30px] md:mt-5 grid grid-cols-1 gap-2 lg:gap-5'>
				<AccountSettingCommon
					label='E-mail:'
					settingValue='Danger1780@gmail.com'
				/>
				<AccountSettingCommon
					label={t('labels.phone') + ':'}
					settingValue='+7 (999) 999-99-99'
				/>
				<AccountSettingCommon
					label='Telegram'
					settingValue='@DangerBowers'
				/>
			</div>
		</div>
	)
}
