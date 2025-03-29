'use client'

import clsx from 'clsx'
import Image from 'next/image'

import CurrencySwitcher from '@/features/currency-switcher/ui/currency-switcher'
import GameSwitcher from '@/features/game-switcher/ui/game-switcher'
import LangSwitcher from '@/features/lang-switcher/ui/lang-switcher'
import { ModeSwitcher } from '@/features/mode-switcher/ui/mode-switcher'
import { HeaderProfile } from '@/features/profile-menu/ui/profile-menu'

import { socials } from '@/entities/socials/model/items'

import { HeaderNavigation } from '@/shared/ui/header-navigation/header-navigation'
import { Media } from '@/shared/ui/media/media'

import cls from './header.module.sass'

const HeaderDesktop = () => {
	return (
		<header className={clsx(cls.base, 'py-5 xl:py-4 pr-12 xl:pr-5  flex items-center justify-between gap-4')}>
			<div className='flex items-center gap-10 xl:gap-5'>
				<GameSwitcher />
				<HeaderNavigation />
			</div>
			<div className='relative shrink-0 w-[156px]'>
				<Image
					src='/logo.png'
					width={156}
					height={37}
					alt='TastyRock logotype'
				/>
			</div>
			<div className='flex items-center gap-6 xl:gap-4'>
				<LangSwitcher className='shrink-0' />
				<CurrencySwitcher className='shrink-0' />
				<Media greaterThanOrEqual='3lg'>
					<div className='flex items-center gap-5'>
						{socials.map(social => (
							<a
								key={social.name}
								href={social.url}
								target='_blank'
								rel='noopener noreferrer'
							>
								<social.icon className='w-5 h-5 fill-secondary-3 duration-200 hover:fill-white' />
							</a>
						))}
					</div>
				</Media>
				<ModeSwitcher />
				<HeaderProfile />
			</div>
		</header>
	)
}

export default HeaderDesktop
