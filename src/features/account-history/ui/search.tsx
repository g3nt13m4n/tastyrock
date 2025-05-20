import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import IconSearch from '@/shared/assets/icons/icon-search.svg'
import { ClassnamesConfig } from '@/shared/types/utility'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'

import cls from './account-history.module.sass'

type ClassnamesKeys = 'base' | 'input_base' | 'input_btn'

interface AccountHistorySearchProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	isMobile?: boolean
}

export const AccountHistorySearch: FC<AccountHistorySearchProps> = ({ classNames, isMobile }) => {
	const [value, setValue] = useState('')

	const t = useTranslations()

	if (isMobile)
		return (
			<Button
				classNames={{ base: clsx(cls.input_btn, classNames?.input_btn) }}
				disableRipple
			>
				<IconSearch className={cls.input_icon} />
			</Button>
		)

	return (
		<Input
			value={value}
			onChange={setValue}
			theme='theme-1'
			placeholder={t('labels.search.placeholder')}
			endContent={
				<>
					{value && (
						<Button
							classNames={{ base: cls.input_btn }}
							onPress={() => setValue('')}
						>
							<IconClose className={cls.input_icon} />
						</Button>
					)}
					<Button
						classNames={{ base: cls.input_btn }}
						isDisabled={!value}
						disableRipple
					>
						<IconSearch className={cls.input_icon} />
					</Button>
				</>
			}
			classNames={{
				base: clsx(cls.base, classNames?.input_base),
				inputWrapper: cls.input_wrapper,
				input: cls.input
			}}
		/>
	)
}
