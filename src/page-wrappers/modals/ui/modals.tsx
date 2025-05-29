import { FC } from 'react'

import { ModalPaymentWaiting } from '@/widgets/modals/modal-payment-waiting/modal-payment-waiting'
import { ModalProcessing } from '@/widgets/modals/modal-processing/modal-processing'

interface PageModalsProps {
	className?: string
}

export const PageModals: FC<PageModalsProps> = ({ className }) => {
	return (
		<div className='flex flex-wrap gap-4'>
			<ModalProcessing />
			<ModalPaymentWaiting />
		</div>
	)
}
