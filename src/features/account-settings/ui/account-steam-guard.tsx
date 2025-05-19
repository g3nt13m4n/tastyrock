'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'
import { SettingsBlock } from '@/shared/ui/settings-block/settings-block'

import cls from './account-settings.module.sass'

type ClassnamesKeys = 'container' | 'inner' | 'input_wrapper'

interface AccountSteamGuardProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const AccountSteamGuard: FC<AccountSteamGuardProps> = ({ classNames }) => {
	const t = useTranslations()

	return (
		<SettingsBlock
			name={t('labels.trade_link') + ':'}
			content={<div className={clsx(cls.badge, 'slot success-1-outlined')}>{t('labels.active')}</div>}
			action={<></>}
			classNames={{
				base: clsx(cls.container, classNames?.container),
				inner: clsx(cls.inner, classNames?.inner, cls._limited, cls._m_no_padding),
				content: cls.content
			}}
		/>
	)
}
