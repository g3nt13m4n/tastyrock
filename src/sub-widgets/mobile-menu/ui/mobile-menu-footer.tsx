import { FC } from 'react'

import { payItems } from '@/entities/pays-list/model/pays'
import { socials } from '@/entities/socials/model/items'

interface MobileMenuFooterProps {
	className?: string
}

export const MobileMenuFooter: FC<MobileMenuFooterProps> = ({ className }) => {
	return (
		<>
			<div className='flex flex-wrap gap-3'>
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
			<div className='flex items-center gap-5'>
				{payItems.map(item => (
					<div key={item.name}>
						<item.icon className='w-8 text-white' />
					</div>
				))}
			</div>
			<p className='text-xs leading-normal text-[#5a576b]'>
				СS Virtuаl Trаdе Ltd., rеg. nо. НЕ 389299. Registered address and the principal place of business 705, Spyrou
				Araouzou & Koumantarias, Fayza House, 3036, Limassol, Cyprus
			</p>
			<p className='text-xs leading-normal text-[#5a576b]'>Copyright © 2025 TastyRock</p>
		</>
	)
}
