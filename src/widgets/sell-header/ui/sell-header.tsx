'use client'

import { useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { FC, memo, useCallback } from 'react'

import { useInfinityProducts } from '@/features/product-list/model/use-infinity-products'
import { SearchInput } from '@/features/product-search/ui/product-search'
import { ProductSort } from '@/features/product-sort/ui/product-sort'
import { SellFilters } from '@/features/sell/ui/sell-filters'
import { SellMode } from '@/features/sell/ui/sell-mode'
import { SellSelectAll } from '@/features/sell/ui/sell-select-all'

import { RefreshButton } from '@/entities/refresh-button/ui/refresh-button'

import IconSearch from '@/shared/assets/icons/icon-search.svg'
import Button from '@/shared/ui/button/button'
import { Media } from '@/shared/ui/media/media'
import { ToolbarDesktop } from '@/shared/ui/toolbar/toolbar-desktop'
import { ToolbarMobile, ToolbarMobileDivider } from '@/shared/ui/toolbar/toolbar-mobile'

import cls from './sell-header.module.sass'

interface SellHeaderProps {
	className?: string
	sortId?: string
}

export const SellHeader: FC<SellHeaderProps> = memo(({ className, sortId = '' }) => {
	const queryClient = useQueryClient()
	const { resetInfinityProducts, refetch } = useInfinityProducts({ sortId: sortId })

	const handleRefetch = useCallback(async () => {
		resetInfinityProducts(queryClient)
		refetch()
	}, [refetch])

	return (
		<>
			<Media
				greaterThanOrEqual='lg'
				className={className}
			>
				<ToolbarDesktop className={cls.base}>
					<SearchInput
						classNames={{ base: cls.search }}
						withTypes={false}
					/>
					<RefreshButton
						className={cls.refresh}
						onClick={handleRefetch}
					/>
					<SellFilters className={cls.filters} />
					<ProductSort
						id={sortId}
						className={cls.sort}
					/>
					<SellMode
						classNames={{
							base: cls.mode,
							radio: cls.mode_radio,
							radio_label: cls.mode_radio_label
						}}
					/>
					<SellSelectAll
						classNames={{ btn_base: cls.btn_all, btn_icon: cls.btn_all_icon, btn_text: cls.btn_all_text }}
					/>
				</ToolbarDesktop>
			</Media>

			<Media
				lessThan='lg'
				className={className}
			>
				<ToolbarMobile className='flex items-center gap-2 2sm:flex-wrap'>
					<RefreshButton
						className='shrink-0'
						onClick={handleRefetch}
					/>
					<ToolbarMobileDivider />
					<div className={'flex items-center gap-2 2sm:w-full 2sm:order-1'}>
						<SellFilters
							isMobile
							className='2sm:grow 2sm:flex 2sm:justify-center'
						/>
						<ToolbarMobileDivider />
						<ProductSort
							id={sortId}
							isMobile
							className='2sm:grow 2sm:flex 2sm:justify-center'
						/>
					</div>
					<SellMode
						classNames={{
							base: cls.mode,
							radio: cls.mode_radio,
							radio_label: cls.mode_radio_label,
							radio_icon: cls.mode_radio_icon
						}}
					/>
					<ToolbarMobileDivider />
					<SellSelectAll
						classNames={{ btn_base: cls.btn_all, btn_icon: cls.btn_all_icon, btn_text: cls.btn_all_text }}
					/>
					<Button
						theme='transparent'
						classNames={{
							base: clsx(cls.search_trigger, 'ml-auto')
						}}
					>
						<IconSearch className={cls.search_trigger_icon} />
					</Button>
				</ToolbarMobile>
			</Media>
		</>
	)
})

SellHeader.displayName = 'SellHeader'
