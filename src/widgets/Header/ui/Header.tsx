import Image from 'next/image'

import CurrencySwitcher from '@/features/CurrencySwitcher/ui/CurrencySwitcher'
import GameSwitcher from '@/features/GameSwitcher/ui/GameSwitcher'
import LangSwitcher from '@/features/LangSwitcher/ui/LangSwitcher'

import { socials } from '@/entities/Socials/model/items'

import { HeaderNavigation } from '@/shared/ui/HeaderNavigation/HeaderNavigation'

const Header = () => {
	return (
		<header className='py-5 pr-12 flex flex-wrap items-center justify-between gap-2'>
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
				<LangSwitcher />
				<CurrencySwitcher />
				<div className='flex items-center gap-5'>
					{socials.map(social => (
						<a
							key={social.name}
							href={social.url}
							target='_blank'
							rel='noopener noreferrer'
						>
							<social.icon className='w-5 h-5 fill-[#75747d]' />
						</a>
					))}
				</div>
			</div>
		</header>
	)
}

export default Header
