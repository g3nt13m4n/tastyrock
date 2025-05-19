'use client'

import { Snippet } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'
import { SettingsBlock } from '@/shared/ui/settings-block/settings-block'

import cls from './account-settings.module.sass'

type ClassnamesKeys = 'container' | 'inner' | 'input_wrapper'

interface AccountSellerLinkProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const AccountSellerLink: FC<AccountSellerLinkProps> = ({ classNames }) => {
	const t = useTranslations()

	return (
		<SettingsBlock
			name={t('labels.seller_link') + ':'}
			content={<div className={cls.value}>https://cs.money/?sellerid=11651241</div>}
			action={
				<Snippet
					codeString='https://cs.money/?sellerid=11651241'
					disableTooltip
					symbol=''
					classNames={{
						base: cls.snippet,
						copyIcon: cls.snippet_icon,
						pre: cls.snippet_pre,
						copyButton: cls.snippet_btn,
						checkIcon: cls.snippet_icon
					}}
				/>
			}
			classNames={{
				base: clsx(cls.container, classNames?.container),
				inner: clsx(cls.inner, classNames?.inner)
			}}
		/>
	)
}
