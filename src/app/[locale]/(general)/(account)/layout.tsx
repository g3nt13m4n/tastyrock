import clsx from 'clsx'
import { ReactNode } from 'react'

import { AccountTabs } from '@/entities/account-tabs/ui/account-tabs'

import cls from './layout.module.sass'

interface Props {
	children: ReactNode
}

export default function Layout({ children }: Props) {
	return (
		<div className={clsx(cls.base, 'account-layout mb-10 lg:mb-5 min-screen-container')}>
			<AccountTabs classNames={{ tab_list: cls.header, panel: cls.body, tab_content: cls.tab }}>{children}</AccountTabs>
		</div>
	)
}
