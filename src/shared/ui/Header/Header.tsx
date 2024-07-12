'use client'

import LangSwitcher from '../LangSwitcher/LangSwitcher'
import { useTranslations } from 'next-intl'
import { useParams, usePathname } from 'next/navigation'

import { Link } from '@/shared/config/i18n/navigation'

const Header = () => {
	const t = useTranslations()
	return (
		<header className='p-4 flex flex-wrap items-center justify-between gap-2'>
			<nav className='flex gap-2 mb-2'>
				<Link href='/'>{t('nav.store')}</Link>
				<Link href={'/about'}>{t('nav.about')}</Link>
			</nav>
			<LangSwitcher />
		</header>
	)
}

export default Header
