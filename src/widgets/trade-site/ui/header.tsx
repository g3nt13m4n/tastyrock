import { useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useCallback } from 'react'

import { ProductFiltersDrawer } from '@/features/product-filters/ui/product-filters-drawer'
import { useInfinityProducts } from '@/features/product-list/model/use-infinity-products'
import { SearchInput } from '@/features/product-search/ui/product-search'
import { ProductSort } from '@/features/product-sort/ui/product-sort'

import { RefreshButton } from '@/entities/refresh-button/ui/refresh-button'

import IconSearch from '@/shared/assets/icons/icon-search.svg'
import Button from '@/shared/ui/button/button'
import { Media } from '@/shared/ui/media/media'
import { ToolbarDesktop } from '@/shared/ui/toolbar/toolbar-desktop'
import { ToolbarMobile, ToolbarMobileDivider } from '@/shared/ui/toolbar/toolbar-mobile'

import cls from './trade-site.module.sass'

interface TradeSiteHeaderProps {
	className?: string
	sortId?: string
	filtersId?: string
}

export const TradeSiteHeader: FC<TradeSiteHeaderProps> = ({ className, sortId = '', filtersId = '' }) => {
	const t = useTranslations()
	const queryClient = useQueryClient()
	const { resetInfinityProducts, refetch } = useInfinityProducts({ sortId, filtersId, keys: ['trade-site'] })

	const handleRefetch = useCallback(async () => {
		resetInfinityProducts(queryClient)
		refetch()
	}, [refetch])

	return (
		<>
			<Media greaterThanOrEqual='lg'>
				<ToolbarDesktop className={clsx(cls.header, className)}>
					<SearchInput
						classNames={{ base: cls.search }}
						withTypes={false}
					/>
					<ProductSort
						id={sortId}
						className={clsx(cls.sort, 'ml-auto')}
					/>
					<RefreshButton
						className={cls.refresh}
						onClick={handleRefetch}
					/>
				</ToolbarDesktop>
			</Media>
			<Media lessThan='lg'>
				<ToolbarMobile className='flex items-center gap-2'>
					<ProductSort
						id={sortId}
						className={clsx(cls.sort)}
						isMobile
					/>
					<Button
						theme='transparent'
						classNames={{
							base: clsx(cls.search_trigger, 'ml-auto')
						}}
					>
						<IconSearch className={cls.search_trigger_icon} />
					</Button>
					<ToolbarMobileDivider />
					<ProductFiltersDrawer id={filtersId} />
				</ToolbarMobile>
			</Media>
		</>
	)
}
