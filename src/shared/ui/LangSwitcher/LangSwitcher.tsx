'use client'

import React, { MouseEvent } from 'react'

import { LocaleType } from '@/shared/config/i18n/config'
import { usePathname, useRouter } from '@/shared/config/i18n/navigation'

const LangSwitcher = () => {
	const router = useRouter()
	const pathname = usePathname()

	const handleLocaleChange = (event: MouseEvent) => {
		const newLocale = (event.target as HTMLSelectElement).value

		router.replace(pathname, { locale: newLocale as LocaleType })
	}

	return (
		<div className='flex items-center gap-3'>
			<button
				className='rounded-xl py-2 px-4 bg-[#806cf5]'
				onClick={handleLocaleChange}
				value='en'
			>
				en
			</button>
			<button
				className='rounded-xl py-2 px-4 bg-[#806cf5]'
				onClick={handleLocaleChange}
				value='ru'
			>
				ru
			</button>
		</div>
	)
}

export default LangSwitcher
