'use client'

import { ModeSwitcher } from '@/features/mode-switcher/ui/mode-switcher'

import { MobileMenu } from '@/sub-widgets/mobile-menu/ui/mobile-menu'

const HeaderMobile = () => {
	return (
		<header className='p-3 flex items-center justify-between gap-3'>
			<MobileMenu />
			<div className='flex items-center gap-4'>
				<ModeSwitcher />
			</div>
		</header>
	)
}

export default HeaderMobile
