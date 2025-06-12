'use client'

import { InputOtp } from '@heroui/react'
import clsx from 'clsx'
import { FC } from 'react'

import cls_m from '@/shared/ui/modal/modal.module.sass'

import cls from './modal-two-factor.module.sass'

interface ModalTwoFactorBackupProps {
	className?: string
}

export const ModalTwoFactorBackup: FC<ModalTwoFactorBackupProps> = ({ className }) => {
	return (
		<div className={clsx(className)}>
			<h3 className={cls.subtitle}>Скопируйте и сохраните личный 2FA код</h3>
			<div className='mt-10 md:mt-5 border border-[#393644] p-5 bg-[#2F2D38] font-primary-reg text-xs text-white text-left break-all'>
				{`window.AjaxState.register([[{"type":"footer"},[{"id":"as-lE0X-1"}],false]]);
defferCSS("https://a.dns-shop.ru/static/05/zgdaql/css/tooltip-ui__sm-max.css","(max-w
defferCSS("https://a.dns-shop.ru/static/05/zgdaql/css/tooltip-ui__md-min.css","(min-
defferCSS("https://a.dns-shop.ru/static/05/16962pu/css/input-number.css");
defferCSS("https://a.dns-shop.ru/static/05/480atd/css/input-small.css");
defferCSS("https://a.dns-shop.ru/static/05/7g9dcs/css/modal.css");
defferCSS("https://a.dns-shop.ru/static/05/88yryx/css/popover-block.css");
defferCSS("https://a.dns-shop.ru/static/05/4ayjap/css/popup.css");
defferCSS("https://a.dns-shop.ru/static/05/1remrez/css/rsu-assembly-hint.css");
defferCSS("https://a.dns-shop.ru/static/05/s5rirn/css/rsu-discuss-modal.css");
defferCSS("https://a.dns-shop.ru/static/05/1i1qzit/css/share.css");
defferCSS("https://a.dns-shop.ru/static/05/15vv3t6/css/rsu-save-dialog.css");
window.EVENT_LAZY_LOAD_UPDATE='LazyLoadUpdate';(function(){if(typeof window.C`}
			</div>
		</div>
	)
}
