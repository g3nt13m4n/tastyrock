import { Skeleton } from '@nextui-org/react'
import clsx from 'clsx'
import { FC } from 'react'

import cls from './ItemCard.module.sass'

interface ItemCardSkeletonProps {
	className?: string
}

export const ItemCardSkeleton: FC<ItemCardSkeletonProps> = ({ className }) => {
	return (
		<div className={clsx(cls.skeleton, cls.skeleton_base, className)}>
			<div>
				<div className='flex items-center justify-between'>
					<div className='flex items-center gap-3'>
						<Skeleton className={clsx(cls.skeleton, cls.skeleton_tag)} />
						<Skeleton className={clsx(cls.skeleton, cls.skeleton_tag)} />
					</div>
					<Skeleton className={clsx(cls.skeleton, cls.skeleton_attach)} />
				</div>
				<Skeleton className={clsx(cls.skeleton, cls.skeleton_image)} />
			</div>
			<div>
				<Skeleton className={clsx(cls.skeleton, cls.skeleton_desc)} />
				<Skeleton className={clsx(cls.skeleton, cls.skeleton_name)} />
				<Skeleton className={clsx(cls.skeleton, cls.skeleton_btn)} />
			</div>
		</div>
	)
}
