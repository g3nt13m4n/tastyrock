import { useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useCallback } from 'react'

import { useInfinityProducts } from '@/features/product-list/model/use-infinity-products'
import { SearchInput } from '@/features/product-search/ui/product-search'
import { ProductSort } from '@/features/product-sort/ui/product-sort'

import { RefreshButton } from '@/entities/refresh-button/ui/refresh-button'

import IconSearch from '@/shared/assets/icons/icon-search.svg'
import Button from '@/shared/ui/button/button'
import { Media } from '@/shared/ui/media/media'
import { ToolbarDesktop } from '@/shared/ui/toolbar/toolbar-desktop'
import { ToolbarMobile } from '@/shared/ui/toolbar/toolbar-mobile'

import cls from './trade-inventory.module.sass'

interface TradeInventoryHeaderProps {
	className?: string
	sortId?: string
}

export const TradeInventoryHeader: FC<TradeInventoryHeaderProps> = ({ className, sortId = '' }) => {
	const t = useTranslations()
	const queryClient = useQueryClient()
	const { resetInfinityProducts, refetch } = useInfinityProducts({ sortId: sortId, keys: ['trade-inventory'] })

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
				</ToolbarMobile>
			</Media>
		</>
	)
}
