'use client'

import { useClickAway } from 'ahooks'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useRef, useState } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'
import { Input } from '@/shared/ui/input/input'
import { SettingsBlock } from '@/shared/ui/settings-block/settings-block'

import cls from './account-settings.module.sass'
import { ApplyButton } from './apply-button'
import { ClearButton } from './clear-button'
import { EditButton } from './edit-button'

type ClassnamesKeys = 'container' | 'inner' | 'input_wrapper' | 'input_base'

interface AccountSettingCommonProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	settingValue?: string
	label?: string
}

export const AccountSettingCommon: FC<AccountSettingCommonProps> = ({ classNames, label, settingValue = '' }) => {
	const t = useTranslations()
	const [isEdit, setIsEdit] = useState(false)
	const [value, setValue] = useState(settingValue)
	const ref = useRef<HTMLDivElement>(null)

	useClickAway(() => {
		setIsEdit(false)
	}, ref)

	return (
		<SettingsBlock
			ref={ref}
			name={label}
			content={
				isEdit ? (
					<Input
						theme='theme-1'
						value={value}
						onChange={v => {
							setValue(v)
						}}
						classNames={{
							inputWrapper: clsx(cls.input_wrapper, classNames?.input_wrapper),
							base: clsx(cls.input_base, cls.theme_1, classNames?.input_base),
							mainWrapper: cls.input_main,
							input: cls.input
						}}
					/>
				) : !value ? (
					<div className={clsx(cls.value, cls._empty)}>{t('labels.not_installed')}</div>
				) : (
					<div className={cls.value}>{value}</div>
				)
			}
			action={
				<div className='flex items-center gap-2 lg:gap-1'>
					{isEdit ? <ApplyButton onClick={() => setIsEdit(false)} /> : <EditButton onClick={() => setIsEdit(true)} />}
					<ClearButton
						isDisabled={!value}
						onClick={() => {
							setValue('')
							setIsEdit(false)
						}}
					/>
				</div>
			}
			classNames={{
				base: clsx(cls.container, classNames?.container),
				inner: clsx(cls.inner, classNames?.inner)
			}}
		/>
	)
}
