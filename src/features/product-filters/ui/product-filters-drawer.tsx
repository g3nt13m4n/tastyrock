import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader, useDisclosure } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'
import { useIsDefaultFilters } from '@/entities/filters/model/use-is-default-filters'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import IconOptions from '@/shared/assets/icons/icon-options.svg'
import { ClassnamesConfig } from '@/shared/types/utility'
import Button from '@/shared/ui/button/button'
import { AppDrawer } from '@/shared/ui/drawer/drawer'

import { ProductFiltersContent } from './product-filters-content'
import cls from './product-filters.module.sass'

type ClassnamesKeys = 'trigger'

interface ProductFiltersDrawerProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	id: string
}

export const ProductFiltersDrawer: FC<ProductFiltersDrawerProps> = ({ classNames, id = '' }) => {
	const t = useTranslations()

	const resetFilters = useFilterStore(id)(state => state.resetFilters)
	const isDefault = useIsDefaultFilters(id)
	const { isOpen, onOpenChange } = useDisclosure()
	return (
		<>
			<Button
				theme='transparent'
				classNames={{ base: clsx(cls.drawer_trigger, classNames?.trigger) }}
				onPress={onOpenChange}
			>
				<IconOptions className={cls.drawer_trigger_icon} />
			</Button>
			<AppDrawer
				theme='theme-2'
				isOpen={isOpen}
				onOpenChange={onOpenChange}
				title={t('filters.title')}
				classNames={{
					body: cls.drawer_body
				}}
				footer={
					<Button
						theme='secondary-3'
						contentTheme='danger-1'
						classNames={{
							base: [cls.btn, 'w-full']
						}}
						isDisabled={isDefault}
						onPress={resetFilters}
					>
						{t('filters.reset.short')}
					</Button>
				}
			>
				<ProductFiltersContent filtersId={id} />
			</AppDrawer>
			{/* <Drawer
				size='lg'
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
								<div className={cls.title}>{t('filters.title')}</div>
								<Button
									onPress={onClose}
									theme='transparent'
									classNames={{ base: cls.close }}
								>
									<IconClose />
								</Button>
							</DrawerHeader>
							<DrawerBody className={clsx(cls.popover_list, 'pb-3 pl-4 md:pl-3 pr-3 scrollbar-2 overscroll-none')}>
								<ProductFiltersContent />
							</DrawerBody>
							<DrawerFooter className='p-4 md:p-3 flex items-center gap-3 md:gap-2'></DrawerFooter>
						</>
					)}
				</DrawerContent>
			</Drawer> */}
		</>
	)
}
