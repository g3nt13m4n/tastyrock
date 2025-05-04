import { Accordion, AccordionItem } from '@heroui/react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { extraNav } from '@/entities/extra-nav/model/nav'

import IconTriangleDown from '@/shared/assets/icons/icon-triangle-down.svg'
import { Link } from '@/shared/config/i18n/navigation'

import cls from './mobile-menu.module.sass'

interface MobileMenuExtraNavProps {
	className?: string
	onClose: () => void
}

export const MobileMenuExtraNav: FC<MobileMenuExtraNavProps> = ({ className, onClose }) => {
	const t = useTranslations()
	return (
		<Accordion
			selectionMode='multiple'
			className={cls.acrd}
			itemClasses={{
				title: cls.acrd_title,
				base: cls.acrd_box,
				trigger: cls.acrd_trigger,
				indicator: cls.acrd_indicator,
				content: cls.acrd_content
			}}
		>
			{extraNav.map(group => (
				<AccordionItem
					key={group.title}
					title={t(group.title)}
					indicator={<IconTriangleDown />}
				>
					<div className={cls.acrd_nav}>
						{group.items.map(item => (
							<Link
								href={item.link}
								key={item.name}
								title={t(item.name)}
								className={cls.acrd_link}
								onClick={onClose}
							>
								{t(item.name)}
							</Link>
						))}
					</div>
				</AccordionItem>
			))}
		</Accordion>
	)
}
