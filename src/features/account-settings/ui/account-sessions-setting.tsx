'use client'

import { spawn } from 'child_process'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useAppResponsive } from '@/shared/lib/use-responsive'
import { ClassnamesConfig } from '@/shared/types/utility'
import { SettingsBlock } from '@/shared/ui/settings-block/settings-block'
import { Tooltip } from '@/shared/ui/tooltip/tooltip'

import cls from './account-settings.module.sass'
import { CommonButton } from './common-button'
import { InfoButton } from './info-button'

type ClassnamesKeys = 'container' | 'inner' | 'input_wrapper'

interface AccountSessionsSettingProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const AccountSessionsSetting: FC<AccountSessionsSettingProps> = ({ classNames }) => {
	const t = useTranslations()

	const breakpoints = useAppResponsive()

	return (
		<SettingsBlock
			content={
				<>
					<div className='font-primary-bold text-sm text-[#75747d] lg:text-xs'>
						{t('labels.active_sessions')}: <span className='text-white'>2</span>
					</div>
					{breakpoints.lg && (
						<Tooltip
							theme='theme-2'
							classNames={{ content: 'w-[140px]	text-center' }}
							content={<div>{t('account.sessions.all_sessions_will_end')}</div>}
						>
							<InfoButton />
						</Tooltip>
					)}
				</>
			}
			action={<CommonButton label={t('labels.end_active_sessions') + ' ›'} />}
			classNames={{
				base: clsx(cls.container, classNames?.container),
				inner: clsx(cls.inner, classNames?.inner),
				content: clsx(cls.content, cls._between)
			}}
		/>
	)
}
