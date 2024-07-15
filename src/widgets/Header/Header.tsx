import LangSwitcher from '../../shared/ui/LangSwitcher/LangSwitcher'
import Image from 'next/image'

import GameSwitcher from '@/features/GameSwitcher/ui/GameSwitcher'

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
			<LangSwitcher />
		</header>
	)
}

export default Header
