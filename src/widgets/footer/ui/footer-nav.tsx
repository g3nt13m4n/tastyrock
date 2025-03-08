import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { extraNav } from '@/entities/extra-nav/model/nav'

import cls from './footer.module.sass'

interface FooterNavProps {
	className?: string
}

export const FooterNav: FC<FooterNavProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<nav className='flex flex-wrap gap-x-[80px] gap-y-[30px] xl:gap-x-[40px]'>
			{extraNav.map(group => (
				<div key={group.title}>
					<h2 className={cls.nav_title}>{t(group.title)}</h2>
					<ul className={cls.nav_list}>
						{group.items.map(item => (
							<li key={item.name}>
								<a
									href={item.link}
									className={cls.nav_link}
								>
									{t(item.name)}
								</a>
							</li>
						))}
					</ul>
				</div>
			))}
		</nav>
	)
}
