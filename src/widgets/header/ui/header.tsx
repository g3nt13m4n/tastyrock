'use client'

import Image from 'next/image'

import CurrencySwitcher from '@/features/currency-switcher/ui/currency-switcher'
import GameSwitcher from '@/features/game-switcher/ui/game-switcher'
import { HeaderProfile } from '@/features/header-profile/ui/header-profile'
import LangSwitcher from '@/features/lang-switcher/ui/lang-switcher'
import { ModeSwitcher } from '@/features/mode-switcher/ui/mode-switcher'

import { socials } from '@/entities/socials/model/items'

import { HeaderNavigation } from '@/shared/ui/header-navigation/header-navigation'
import { Media } from '@/shared/ui/media/media'

const Header = () => {
	return (
		<Media greaterThanOrEqual='lg'>
			<header className='py-5 pr-12 flex items-center justify-between gap-4'>
				<div className='flex items-center gap-10'>
					<GameSwitcher />
					<HeaderNavigation />
				</div>
				<div className='relative w-[160px] h-10'>
					<Image
						src='/logo.png'
						alt='TastyRock logotype'
						sizes='100%'
						fill
						priority={true}
					/>
				</div>
				<div className='flex items-center gap-6'>
					<LangSwitcher className='shrink-0' />
					<CurrencySwitcher className='shrink-0' />
					<div className='flex items-center gap-5'>
						{socials.map(social => (
							<a
								key={social.name}
								href={social.url}
								target='_blank'
								rel='noopener noreferrer'
							>
								<social.icon className='w-5 h-5 fill-[#75747d] duration-200 hover:fill-white' />
							</a>
						))}
					</div>
					<ModeSwitcher />
					<HeaderProfile />
				</div>
			</header>
		</Media>
	)
}

export default Header
