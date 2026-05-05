'use client'

import { tabsList } from '../model/data'
import { Tab } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, ReactNode } from 'react'

import { useLocalePathname } from '@/shared/config/i18n/navigation'
import { ClassnamesConfig } from '@/shared/types/utility'
import { Media } from '@/shared/ui/media/media'
import { Tabs } from '@/shared/ui/tabs/tabs'

import cls from './account-tabs.module.sass'

type ClassnamesKeys = 'panel' | 'tab_wrapper' | 'tab_list' | 'tab_content'

interface AccountTabsProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	children?: ReactNode
}

export const AccountTabs: FC<AccountTabsProps> = ({ classNames, children }) => {
	const t = useTranslations()
	const pathname = useLocalePathname()

	const cn = {
		base: cls.tab_base,
		tab: cls.tab,
		tabList: clsx(cls.tab_list, classNames?.tab_list),
		tabWrapper: classNames?.tab_wrapper,
		tabContent: clsx(cls.tab_content, classNames?.tab_content),
		cursor: cls.cursor,
		panel: clsx(cls.tab_panel, classNames?.panel)
	}

	return (
		<>
			<Media
				greaterThanOrEqual='lg'
				className='h-full flex flex-col'
			>
				<Tabs
					ariaLabel='account navigation'
					selectedKey={pathname}
					theme='theme-2'
					classNames={cn}
				>
					{tabsList.map(({ icon: Icon, link, title }) => (
						<Tab
							key={link}
							href={link}
							title={
								<>
									<Icon className={cls.tab_icon} />
									<div className={cls.tab_title}>{t(title)}</div>
								</>
							}
						>
							{children}
						</Tab>
					))}
				</Tabs>
			</Media>
			<Media
				lessThan='lg'
				className='h-full flex flex-col'
			>
				<Tabs
					ariaLabel='account navigation'
					selectedKey={pathname}
					theme='theme-3'
					classNames={cn}
				>
					{tabsList.map(({ icon: Icon, link, shortTitle }) => (
						<Tab
							key={link}
							href={link}
							title={
								<>
									<div className={cls.tab_title}>{t(shortTitle)}</div>
								</>
							}
						>
							{children}
						</Tab>
					))}
				</Tabs>
			</Media>
		</>
	)
}
