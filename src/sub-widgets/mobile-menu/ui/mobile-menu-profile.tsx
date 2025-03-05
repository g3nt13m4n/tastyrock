import { Accordion, AccordionItem } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'

import { ProfileMenuItem } from '@/features/profile-menu/ui/profile-menu-item'

import { profileNavList } from '@/entities/profile-nav/model/navigation'

import cls from './mobile-menu.module.sass'

interface MobileMenuProfileProps {
	className?: string
}

export const MobileMenuProfile: FC<MobileMenuProfileProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.profile, className)}>
			<Accordion className='p-0'>
				<AccordionItem
					startContent={
						<Image
							src='/images/avatar-1.png'
							alt='profile avatar'
							width={45}
							height={45}
							className={cls.profile_avatar}
						/>
					}
					title={'Username username username'}
					subtitle={<> {t('labels.trades')}: 0 </>}
					classNames={{
						trigger: cls.profile_trigger,
						title: cls.profile_name,
						subtitle: cls.profile_sub,
						startContent: cls.profile_avatar
					}}
				>
					{profileNavList.map(item => {
						if (item.type === 'modal') {
							return (
								<ProfileMenuItem
									key={item.src}
									label={item.label}
									icon={item.icon}
								/>
							)
						}
						return (
							<Link
								href={item.src}
								key={item.src}
							>
								<ProfileMenuItem
									label={item.label}
									icon={item.icon}
								/>
							</Link>
						)
					})}
				</AccordionItem>
			</Accordion>
		</div>
	)
}
