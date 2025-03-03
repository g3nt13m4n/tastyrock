'use client'

import { Media } from '@/shared/ui/media/media'

import HeaderDesktop from './header-desktop'
import HeaderMobile from './header-mobile'

const Header = () => {
	return (
		<>
			<Media greaterThanOrEqual='lg'>
				<HeaderDesktop />
			</Media>
			<Media lessThan='lg'>
				<HeaderMobile />
			</Media>
		</>
	)
}

export default Header
