'use client'

import { Snippet } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'
import { SettingsBlock } from '@/shared/ui/settings-block/settings-block'

import cls from './account-settings.module.sass'

type ClassnamesKeys = 'container' | 'inner' | 'input_wrapper'

interface AccountSteamIDProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const AccountSteamID: FC<AccountSteamIDProps> = ({ classNames }) => {
	const t = useTranslations()

	return (
		<SettingsBlock
			name={'Steam ID64:'}
			content={<div className={cls.value}>76561199500883014</div>}
			classNames={{
				base: clsx(cls.container, classNames?.container),
				inner: clsx(cls.inner, classNames?.inner)
			}}
		/>
	)
}
