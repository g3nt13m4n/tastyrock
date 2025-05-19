'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'
import { SettingsBlock } from '@/shared/ui/settings-block/settings-block'

import cls from './account-settings.module.sass'
import { CommonButton } from './common-button'

type ClassnamesKeys = 'container' | 'inner' | 'input_wrapper'

interface AccountTwoFactorProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const AccountTwoFactor: FC<AccountTwoFactorProps> = ({ classNames }) => {
	const t = useTranslations()

	return (
		<SettingsBlock
			name={t('labels.two_factor') + ':'}
			content={<div className={clsx(cls.badge, 'slot danger-3-outlined')}>{t('labels.inactive')}</div>}
			action={<CommonButton label={t('labels.activate') + ' ›'} />}
			classNames={{
				base: clsx(cls.container, classNames?.container),
				inner: clsx(cls.inner, classNames?.inner, cls._limited, cls._m_no_padding),
				content: cls.content
			}}
		/>
	)
}
