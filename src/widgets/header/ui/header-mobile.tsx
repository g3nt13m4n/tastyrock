'use client'

import clsx from 'clsx'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useRef, useState } from 'react'

import { ModeSwitcher } from '@/features/mode-switcher/ui/mode-switcher'

import { MobileMenu } from '@/sub-widgets/mobile-menu/ui/mobile-menu'

const HeaderMobile = () => {
	const ref = useRef(null)
	const [isScrollDown, setIsScrollDown] = useState(false)
	const { scrollY } = useScroll({
		target: ref
	})

	useMotionValueEvent(scrollY, 'change', current => {
		const diff = current - (scrollY.getPrevious() || 0)
		setIsScrollDown(diff > 0)
	})

	return (
		<div className='h-[70px]'>
			<header
				ref={ref}
				className={clsx(
					'fixed z-[10] top-0 left-0 w-full p-3 flex items-center justify-between gap-3 bg-bg duration-200',
					isScrollDown && '-translate-y-full'
				)}
			>
				<MobileMenu />
				<div className='flex items-center gap-4'>
					<ModeSwitcher />
				</div>
			</header>
		</div>
	)
}

export default HeaderMobile
