import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader, Tab, useDisclosure } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { TradeCard } from '@/entities/product/ui/trade-card'

import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconClose from '@/shared/assets/icons/icon-close.svg'
import Button from '@/shared/ui/button/button'
import { Tabs } from '@/shared/ui/tabs/tabs'

import { tradeCartList } from './model/inventory'
import { tradeSiteList } from './model/site'
import cls from './trade-cart.module.sass'

interface TradeCartDrawerProps {
	className?: string
}

export const TradeCartDrawer: FC<TradeCartDrawerProps> = ({ className }) => {
	const t = useTranslations()
	const { isOpen, onOpenChange } = useDisclosure()
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: clsx(cls.trigger, className) }}
				onPress={onOpenChange}
			>
				<div className='text-left'>
					<div className={cls.trigger_sum}>$ 9.700</div>
					<div className={cls.trigger_label}>{t('trade.you_offer')}</div>
				</div>
				<IconCart className={cls.trigger_icon} />
				<div className='text-right'>
					<div className={cls.trigger_sum}>$ 9.700</div>
					<div className={cls.trigger_label}>{t('trade.you_get')}</div>
				</div>
			</Button>
			<Drawer
				size='2xl'
				isOpen={isOpen}
				onOpenChange={onOpenChange}
				placement='bottom'
				hideCloseButton
				classNames={{
					base: cls.drawer
				}}
			>
				<DrawerContent>
					{onClose => (
						<>
							<DrawerHeader className='p-4 md:p-3 flex items-center justify-between gap-3'>
								<div className={cls.title}>{t('trade.trade')}</div>
								<Button
									onPress={onClose}
									theme='transparent'
									classNames={{ base: cls.drawer_close }}
								>
									<IconClose />
								</Button>
							</DrawerHeader>
							<DrawerBody className={clsx(cls.drawer_body, 'pb-3 px-3')}>
								<Tabs
									ariaLabel='trade-cart-drawer-tabs'
									classNames={{
										base: cls.tabs,
										tabList: cls.tab_list,
										tab: cls.tab,
										tabContent: cls.tab_content,
										panel: cls.panel
									}}
								>
									<Tab
										title={
											<>
												<div className={cls.label}>{t('trade.you_offer')}</div>
												<div className={cls.sum}>$ 9.700</div>
											</>
										}
									>
										<div className={clsx(cls.list_wrapper, 'scrollbar-1')}>
											<div className={cls.list}>
												{tradeCartList.map(item => (
													<TradeCard
														key={item.id}
														data={item}
														classNames={{
															base: cls.card,
															image: cls.card_image,
															button: cls.card_btn,
															description: cls.card_desc,
															attach_list: cls.card_attach_list,
															sticker: cls.card_sticker
														}}
													/>
												))}
											</div>
										</div>
									</Tab>
									<Tab
										title={
											<>
												<div className={cls.label}>{t('trade.you_get')}</div>
												<div className={cls.sum}>$ 9.700</div>
											</>
										}
									>
										<div className={clsx(cls.list_wrapper, 'scrollbar-1')}>
											<div className={cls.list}>
												{tradeSiteList.map(item => (
													<TradeCard
														key={item.id}
														data={item}
														classNames={{
															base: cls.card,
															image: cls.card_image,
															button: cls.card_btn,
															description: cls.card_desc,
															attach_list: cls.card_attach_list,
															sticker: cls.card_sticker
														}}
													/>
												))}
											</div>
										</div>
									</Tab>
								</Tabs>
							</DrawerBody>
							<DrawerFooter className='flex flex-col p-4 gap-3'>
								<Button
									theme='primary'
									classNames={{ base: cls.drawer_btn }}
								>
									<div>
										<span>{t('trade.to_trade')}</span>
										<div className='text-center'>
											<div className='font-primary-med text-xs'>{t('trade.balance_after_trade')}: $ 9.700</div>
										</div>
									</div>
								</Button>
							</DrawerFooter>
						</>
					)}
				</DrawerContent>
			</Drawer>
		</>
	)
}
