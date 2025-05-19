'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import { ClassnamesConfig } from '@/shared/types/utility'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'
import { SettingsBlock } from '@/shared/ui/settings-block/settings-block'

import cls from './account-settings.module.sass'
import { CommonButton } from './common-button'

type ClassnamesKeys = 'container' | 'inner' | 'input_wrapper'

interface AccountTradeLinkProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const AccountTradeLink: FC<AccountTradeLinkProps> = ({ classNames }) => {
	const t = useTranslations()
	const [value, setValue] = useState('https://steamcommunity.com/tradeoffer/new/?partner=15428')

	return (
		<SettingsBlock
			name={t('labels.trade_link') + ':'}
			content={
				<Input
					theme='theme-1'
					value={value}
					onChange={v => {
						setValue(v)
					}}
					endContent={
						<Button
							theme='transparent'
							classNames={{ base: cls.input_btn_square }}
							onPress={() => setValue('')}
						>
							<IconClose className={cls.input_btn_square_icon} />
						</Button>
					}
					classNames={{
						inputWrapper: cls.input_wrapper,
						base: clsx(cls.input_base, cls.theme_2),
						mainWrapper: cls.input_main,
						input: cls.input
					}}
				/>
			}
			action={<CommonButton label={t('labels.get_link')} />}
			classNames={{
				base: clsx(cls.container, classNames?.container),
				inner: clsx(cls.inner, classNames?.inner),
				title: 'min-w-[20%] lg:min-w-0',
				action: 'min-w-[25%] lg:min-w-0'
			}}
		/>
	)
}
