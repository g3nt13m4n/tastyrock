'use client'

import { languages } from '../model/items'
import { ILanguageItem } from '../model/types'
import { useLocale } from 'next-intl'
import React, { MouseEvent } from 'react'

import { LocaleType } from '@/shared/config/i18n/config'
import { usePathname, useRouter } from '@/shared/config/i18n/navigation'
import HeaderSelect from '@/shared/ui/HeaderSelect/HeaderSelect'

const LangSwitcher = () => {
	const router = useRouter()
	const pathname = usePathname()

	const locale = useLocale()
	console.log('locale: ', locale)

	const handleLocaleChange = (value: string) => {
		console.log(value)
		router.replace(pathname, { locale: value as LocaleType })
	}

	const getLanguageObject = (value: string): ILanguageItem => {
		const languageObj = languages.find(language => language.value === value) || languages[0]
		languageObj.hideLabel = true
		return languageObj
	}

	return (
		<HeaderSelect
			value={getLanguageObject(locale)}
			items={languages}
			onChangeValue={handleLocaleChange}
		/>
	)
}

export default LangSwitcher
