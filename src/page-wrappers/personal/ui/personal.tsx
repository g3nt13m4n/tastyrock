import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { AccountContacts } from '@/widgets/account-contacts/ui/account-contacts'
import { AccountCookies } from '@/widgets/account-cookie/ui/account-cookie'
import { AccountGeneral } from '@/widgets/account-general/ui/account-general'
import { AccountProfile } from '@/widgets/account-profile/ui/account-profile'

import { AccountTabTitle } from '@/entities/account-tabs/ui/account-tab-title'

import cls_acc from '@/shared/styles/account.module.sass'

import cls from './personal.module.sass'

interface PersonalProps {
	className?: string
}

export const PagePersonal: FC<PersonalProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div>
			<AccountTabTitle title='account.personal.title' />
			<div className={cls.grid}>
				<div className={cls.profile}>
					<AccountProfile />
				</div>
				<div className={cls.info}>
					<AccountGeneral />
				</div>
				<div className={cls.contact}>
					<AccountContacts />
				</div>
				<div className={cls.cookie}>
					<AccountCookies />
				</div>
			</div>
		</div>
	)
}
