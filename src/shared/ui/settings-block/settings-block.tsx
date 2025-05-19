import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, ReactNode, forwardRef } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './settings-block.module.sass'

type ClassnamesKeys = 'base' | 'title' | 'inner' | 'content' | 'action'

interface SettingsBlockProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	name?: string
	content?: ReactNode
	action?: ReactNode
}

export const SettingsBlock = forwardRef<HTMLDivElement, SettingsBlockProps>(
	({ classNames, name, content, action }, ref) => {
		const t = useTranslations()
		return (
			<div
				ref={ref}
				className={clsx(cls.base, classNames?.base)}
			>
				{name && <div className={clsx(cls.title, classNames?.title)}>{name}</div>}
				<div className={clsx(cls.inner, classNames?.inner)}>
					{content && <div className={clsx(cls.content, classNames?.content)}>{content}</div>}
					{action && <div className={clsx(cls.action, classNames?.action)}>{action}</div>}
				</div>
			</div>
		)
	}
)

SettingsBlock.displayName = 'SettingsBlock'
