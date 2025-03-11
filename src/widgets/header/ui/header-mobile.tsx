'use client'

import clsx from 'clsx'

import { ModeSwitcher } from '@/features/mode-switcher/ui/mode-switcher'

import { MobileMenu } from '@/sub-widgets/mobile-menu/ui/mobile-menu'

const HeaderMobile = () => {
	return (
		<header className={clsx('w-full h-[70px] px-3 flex items-center justify-between gap-3 bg-bg duration-200')}>
			<MobileMenu />
			<div className='flex items-center gap-4'>
				<ModeSwitcher />
			</div>
		</header>
	)
}

export default HeaderMobile
