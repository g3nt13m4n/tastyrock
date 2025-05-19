import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import cls_acc from '@/shared/styles/account.module.sass'
import Button from '@/shared/ui/button/button'

import cls from './account-cookie.module.sass'

interface AccountCookieProps {
	className?: string
}

export const AccountCookies: FC<AccountCookieProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls_acc.container, cls_acc.container_inner, className)}>
			<h2 className={cls_acc.container_title}>{t('cookie.settings_title')}</h2>
			<div className='flex items-start gap-4 md:flex-col'>
				<div className={clsx(cls.info, 'grow')}>
					<p>{t('cookie.settings_text')}</p>
					<p>
						<a href='#'>{t('cookie.settings_link')}</a>
					</p>
				</div>
				<Button
					theme='primary'
					classNames={{ base: 'shrink-0 rounded-[6px] h-[46px] px-5 font-primary-bold text-sm uppercase' }}
				>
					{t('labels.manage')}
				</Button>
			</div>
		</div>
	)
}
