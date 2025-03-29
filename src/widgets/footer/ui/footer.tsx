import { payItems } from '../../../entities/pays-list/model/pays'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC } from 'react'

import { socials } from '@/entities/socials/model/items'

import BackPic from '@/shared/assets/images/footer-backpic.png'
import FooterPic from '@/shared/assets/images/footer-pic.png'

import { FooterNav } from './footer-nav'
import cls from './footer.module.sass'

interface FooterProps {
	className?: string
}

export const Footer: FC<FooterProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<footer className={clsx(cls.base, className)}>
			<Image
				src={BackPic}
				alt='back pic'
				className={cls.backpic}
			/>
			<Image
				src={FooterPic}
				alt='picture'
				className={cls.pic}
			/>
			<div className={cls.inner}>
				<FooterNav />
				<div className='max-w-[560px] xl:max-w-[460px] 3md:max-w-[360px] flex flex-col items-end gap-5 2md:self-end 3sm:self-center 3sm:items-center'>
					<Image
						src='/logo.png'
						width={156}
						height={37}
						alt='TastyRock logotype'
						className={cls.logo}
					/>
					<p className='text-xs leading-normal text-[#5a576b] text-right 3sm:text-center'>
						СS Virtuаl Trаdе Ltd., rеg. nо. НЕ 389299. Registered address and the principal place of business 705,
						Spyrou Araouzou & Koumantarias, Fayza House, 3036, Limassol, Cyprus
					</p>
					<div className='flex flex-wrap gap-x-[60px] lg:gap-x-[30px] gap-y-4'>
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
						<div className='flex items-center gap-5'>
							{payItems.map(item => (
								<div key={item.name}>
									<item.icon className='w-8 text-white' />
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}
