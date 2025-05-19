'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'
import { SettingsBlock } from '@/shared/ui/settings-block/settings-block'

import cls from './account-settings.module.sass'
import { CommonButton } from './common-button'

type ClassnamesKeys = 'container' | 'inner' | 'input_wrapper'

interface AccountKYCSettingProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const AccountKYCSetting: FC<AccountKYCSettingProps> = ({ classNames }) => {
	const t = useTranslations()

	return (
		<SettingsBlock
			name={t('labels.kyc') + ':'}
			content={<div className={clsx(cls.badge, 'slot danger-3-outlined')}>{t('labels.unverified')}</div>}
			action={<CommonButton label={t('labels.kyc_verify') + ' ›'} />}
			classNames={{
				base: clsx(cls.container, classNames?.container),
				inner: clsx(cls.inner, classNames?.inner, cls._limited, cls._m_no_padding),
				content: cls.content
			}}
		/>
	)
}
