'use client'

import { tabsList } from '../model/data'
import { Tab } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, ReactNode } from 'react'

import { usePathname } from '@/shared/config/i18n/navigation'
import { useAppResponsive } from '@/shared/lib/use-responsive'
import { ClassnamesConfig } from '@/shared/types/utility'
import { Tabs } from '@/shared/ui/tabs/tabs'

import cls from './account-tabs.module.sass'

type ClassnamesKeys = 'panel' | 'tab_wrapper' | 'tab_list' | 'tab_content'

interface AccountTabsProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	children?: ReactNode
}

export const AccountTabs: FC<AccountTabsProps> = ({ classNames, children }) => {
	const t = useTranslations()
	const pathname = usePathname()
	const breakpoints = useAppResponsive()
	return (
		<Tabs
			ariaLabel='account navigation'
			selectedKey={pathname}
			theme={breakpoints.lg ? 'theme-2' : 'theme-3'}
			classNames={{
				base: cls.tab_base,
				tab: cls.tab,
				tabList: clsx(cls.tab_list, classNames?.tab_list),
				tabWrapper: classNames?.tab_wrapper,
				tabContent: clsx(cls.tab_content, classNames?.tab_content),
				cursor: cls.cursor,
				panel: clsx(cls.tab_panel, classNames?.panel)
			}}
		>
			{tabsList.map(({ icon: Icon, link, title, shortTitle }) => (
				<Tab
					key={link}
					href={link}
					title={
						<>
							{breakpoints.lg && <Icon className={cls.tab_icon} />}
							<div className={cls.tab_title}>{t(breakpoints.lg ? title : shortTitle)}</div>
						</>
					}
				>
					{children}
				</Tab>
			))}
		</Tabs>
	)
}
