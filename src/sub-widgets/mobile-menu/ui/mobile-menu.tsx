import { Divider, Drawer, DrawerBody, DrawerContent, useDisclosure } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC } from 'react'

import { payItems } from '@/widgets/footer/model/pays'

import CurrencySwitcher from '@/features/currency-switcher/ui/currency-switcher'
import LangSwitcher from '@/features/lang-switcher/ui/lang-switcher'

import { socials } from '@/entities/socials/model/items'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import Button from '@/shared/ui/button/button'

import { MobileMenuNav } from './mobile-menu-nav'
import { MobileMenuProfile } from './mobile-menu-profile'
import cls from './mobile-menu.module.sass'

interface MobileMenuProps {
	className?: string
}

export const MobileMenu: FC<MobileMenuProps> = ({ className }) => {
	const t = useTranslations()

	const { isOpen, onOpen, onOpenChange } = useDisclosure()

	return (
		<div className={clsx(cls.base, className)}>
			<Button
				onPress={onOpen}
				theme='secondary-4'
				classNames={{
					base: cls.trigger
				}}
			>
				<span></span>
				<span></span>
				<span></span>
			</Button>
			<Drawer
				isOpen={isOpen}
				onOpenChange={onOpenChange}
				placement='left'
				hideCloseButton
				classNames={{
					base: cls.drawer,
					wrapper: cls.drawer_wrapper,
					body: cls.drawer_body
				}}
			>
				<DrawerContent>
					{onClose => (
						<>
							<DrawerBody>
								<div className='flex items-center gap-3'>
									<Button
										onPress={onClose}
										theme='secondary-4'
										classNames={{
											base: cls.trigger
										}}
									>
										<IconClose />
									</Button>
									<Image
										src='/logo.png'
										width={156}
										height={37}
										alt='TastyRock logotype'
										className={cls.logo}
									/>
								</div>
								<MobileMenuProfile className='mt-4' />
								<Divider className='bg-bg-2' />
								<MobileMenuNav />
								<Divider className='bg-bg-2' />
								<div className='flex flex-wrap items-center gap-3'>
									<CurrencySwitcher isMobile />
									<LangSwitcher isMobile />
								</div>
								<Divider className='bg-bg-2' />
								<div className='flex flex-wrap gap-3'>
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
								<div className='flex items-center gap-5'>
									{payItems.map(item => (
										<div key={item.name}>
											<item.icon className='w-8 text-white' />
										</div>
									))}
								</div>
								<p className='text-xs leading-normal text-[#5a576b]'>
									СS Virtuаl Trаdе Ltd., rеg. nо. НЕ 389299. Registered address and the principal place of business 705,
									Spyrou Araouzou & Koumantarias, Fayza House, 3036, Limassol, Cyprus
								</p>
								<p className='text-xs leading-normal text-[#5a576b]'>Copyright © 2025 TastyRock</p>
							</DrawerBody>
						</>
					)}
				</DrawerContent>
			</Drawer>
		</div>
	)
}
