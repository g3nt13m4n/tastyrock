import { FC } from 'react'

import { ModalItemWithdrawn } from '@/widgets/modals/modal-item-withdrawn/modal-item-withdrawn'
import { ModalPaymentWaiting } from '@/widgets/modals/modal-payment-waiting/modal-payment-waiting'
import { ModalProcessing } from '@/widgets/modals/modal-processing/modal-processing'
import { ModalProductAddedToList } from '@/widgets/modals/modal-product-added-to-list/modal-product-added-to-list'
import { ModalWaitingTradeOffer } from '@/widgets/modals/modal-waiting-trade-offer/modal-waiting-trade-offer'

interface PageModalsProps {
	className?: string
}

export const PageModals: FC<PageModalsProps> = ({ className }) => {
	return (
		<div className='flex flex-wrap gap-4'>
			<ModalProcessing />
			<ModalPaymentWaiting />
			<ModalItemWithdrawn />
			<ModalProductAddedToList />
			<ModalWaitingTradeOffer />
		</div>
	)
}
