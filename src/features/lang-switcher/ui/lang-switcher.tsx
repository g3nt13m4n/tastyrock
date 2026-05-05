'use client'

import { languages } from '../model/items'
import { ILanguageItem } from '../model/types'
import { useLocale } from 'next-intl'
import { FC } from 'react'

import { LocaleType } from '@/shared/config/i18n/config'
import { useLocalePathname, useLocaleRouter } from '@/shared/config/i18n/navigation'
import HeaderSelect from '@/shared/ui/header-select/header-select'
import { SelectDrawer } from '@/shared/ui/select/select-drawer'

interface LangSwitcherProps {
	className?: string
	isMobile?: boolean
}

const LangSwitcher: FC<LangSwitcherProps> = ({ className, isMobile }) => {
	const router = useLocaleRouter()
	const pathname = useLocalePathname()

	const locale = useLocale()

	const changeLocale = (value: string) => {
		router.replace(pathname, { locale: value as LocaleType })
	}

	const getLanguageObject = (value: string): ILanguageItem => {
		const languageObj = languages.find(language => language.value === value) || languages[0]
		languageObj.hideLabel = true
		return languageObj
	}

	if (isMobile)
		return (
			<SelectDrawer
				triggerTheme='secondary-2'
				type='type-2'
				value={getLanguageObject(locale)}
				items={languages}
				onChangeValue={changeLocale}
				className={className}
			/>
		)

	return (
		<HeaderSelect
			value={getLanguageObject(locale)}
			items={languages}
			onChangeValue={changeLocale}
			className={className}
		/>
	)
}

export default LangSwitcher
