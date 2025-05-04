import { Divider, Drawer, DrawerBody, DrawerContent, useDisclosure } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import CurrencySwitcher from '@/features/currency-switcher/ui/currency-switcher'
import LangSwitcher from '@/features/lang-switcher/ui/lang-switcher'

import Button from '@/shared/ui/button/button'

import { MobileMenuExtraNav } from './mobile-menu-extra-nav'
import { MobileMenuFooter } from './mobile-menu-footer'
import { MobileMenuHeader } from './mobile-menu-header'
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
								<MobileMenuHeader onClose={onClose} />
								<MobileMenuProfile className='mt-4' />
								<Divider className='bg-bg-2' />
								<MobileMenuNav onClose={onClose} />
								<Divider className='bg-bg-2' />
								<div className='flex flex-wrap items-center gap-3'>
									<CurrencySwitcher isMobile />
									<LangSwitcher isMobile />
								</div>
								{/* <Divider className='bg-bg-2' /> */}
								<MobileMenuExtraNav onClose={onClose} />
								<Divider className='bg-bg-2' />
								<MobileMenuFooter />
							</DrawerBody>
						</>
					)}
				</DrawerContent>
			</Drawer>
		</div>
	)
}
