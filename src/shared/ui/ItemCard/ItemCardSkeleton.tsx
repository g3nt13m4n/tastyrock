import { Skeleton } from '@nextui-org/react'
import clsx from 'clsx'
import { FC } from 'react'

import cls from './ItemCard.module.sass'

interface ItemCardSkeletonProps {
	className?: string
}

export const ItemCardSkeleton: FC<ItemCardSkeletonProps> = ({ className }) => {
	return (
		<div className={clsx(cls.base, cls.skeleton_base, className)}>
			<div>
				<div className='flex items-center justify-between'>
					<div className='flex items-center gap-1'>
						<div className={clsx(cls.skeleton, cls.skeleton_tag)}></div>
						<div className={clsx(cls.skeleton, cls.skeleton_tag)}></div>
					</div>
					<div className={clsx(cls.skeleton, cls.skeleton_attach)}></div>
				</div>
				<div className={clsx(cls.skeleton, cls.skeleton_image)}></div>
			</div>
			<div>
				<div className={clsx(cls.skeleton, cls.skeleton_desc)}></div>
				<div className={clsx(cls.skeleton, cls.skeleton_name)}></div>
				<div className={clsx(cls.skeleton, cls.skeleton_btn)}></div>
			</div>
		</div>
	)
}
