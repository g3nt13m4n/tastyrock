import { Tabs as NTabs, Tab } from '@heroui/react'
import { useTranslations } from 'next-intl'
import { Key, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './tabs.module.sass'

const tabsVariant = tv({
	variants: {
		theme: {
			'theme-1': cls.theme_1,
			'theme-2': cls.theme_2,
			'theme-3': cls.theme_3
		}
	},
	defaultVariants: {
		theme: 'theme-1'
	}
})

type ClassnamesKeys = 'base' | 'cursor' | 'panel' | 'tab' | 'tabContent' | 'tabList' | 'tabWrapper'

export interface TabProps {
	id: string
	title: ReactNode
	content: ReactNode
}

interface TabsProps<T extends TabProps> extends VariantProps<typeof tabsVariant> {
	ariaLabel?: string
	selectedKey?: string | number
	onSelectionChange?: (key: Key) => void
	classNames?: ClassnamesConfig<ClassnamesKeys>
	items?: T[]
	children?: ReactNode
}

export const Tabs = <T extends TabProps>(props: TabsProps<T>) => {
	const { classNames, ariaLabel, selectedKey, onSelectionChange, items, children } = props

	const t = useTranslations()

	return (
		<NTabs
			aria-label={ariaLabel || 'tabs'}
			selectedKey={selectedKey}
			onSelectionChange={onSelectionChange}
			items={items}
			classNames={{
				base: [cls.base, tabsVariant(props), classNames?.base],
				cursor: [cls.cursor, classNames?.cursor],
				panel: [cls.panel, classNames?.panel],
				tab: [cls.tab, classNames?.tab],
				tabContent: [cls.tabContent, classNames?.tabContent],
				tabList: [cls.tabList, classNames?.tabList],
				tabWrapper: [cls.tabWrapper, classNames?.tabWrapper]
			}}
		>
			{items
				? (item: T) => (
						<Tab
							key={item.id}
							title={item.title}
						>
							{item.content}
						</Tab>
					)
				: children}
		</NTabs>
	)
}
