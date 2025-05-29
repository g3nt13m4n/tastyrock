import clsx from 'clsx'
import { FC } from 'react'

import { ModalProcessing } from '@/widgets/modals/modal-processing/modal-processing'

// import cls from './modals.module.sass'

interface PageModalsProps {
	className?: string
}

export const PageModals: FC<PageModalsProps> = ({ className }) => {
	return (
		<div className='flex flex-wrap gap-4'>
			<ModalProcessing />
		</div>
	)
}
