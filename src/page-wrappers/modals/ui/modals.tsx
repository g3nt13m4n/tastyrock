import { FC } from 'react'

import { ModalTwoFactor } from '@/widgets/modals/modal-2fa/modal-2fa'
import { ModalAddFundsToMarket } from '@/widgets/modals/modal-add-funds-market/modal-add-funds-market'
import { ModalBotsList } from '@/widgets/modals/modal-bots-list/modal-bots-list'
import { ModalCannotAcceptBet } from '@/widgets/modals/modal-cannot-accept-bet/modal-cannot-accept-bet'
import { ModalConsentDataCollection } from '@/widgets/modals/modal-consent-data-collection/modal-consent-data-collection'
import { ModalItemStatusCheck } from '@/widgets/modals/modal-item-status-check/modal-item-status-check'
import { ModalItemWithdrawn } from '@/widgets/modals/modal-item-withdrawn/modal-item-withdrawn'
import { ModalPaymentMarket } from '@/widgets/modals/modal-payment-market/modal-payment-market'
import { ModalPaymentTrade } from '@/widgets/modals/modal-payment-trade/modal-payment-trade'
import { ModalPaymentWaiting } from '@/widgets/modals/modal-payment-waiting/modal-payment-waiting'
import { ModalProcessing } from '@/widgets/modals/modal-processing/modal-processing'
import { ModalProductAddedToList } from '@/widgets/modals/modal-product-added-to-list/modal-product-added-to-list'
import { ModalProduct } from '@/widgets/modals/modal-product/modal-product'
import { ModalProductSell } from '@/widgets/modals/modal-product/modal-product-sell'
import { ModalRandomBoxWin } from '@/widgets/modals/modal-random-box-win/modal-random-box-win'
import { ModalSubscriptionPayment } from '@/widgets/modals/modal-subscription-payment/modal-subscription-payment'
import { ModalSubscription } from '@/widgets/modals/modal-subscription/modal-subscription'
import { ModalTradeProcess } from '@/widgets/modals/modal-trade-process/modal-trade-process'
import { ModalTradeStatus } from '@/widgets/modals/modal-trade-status/modal-trade-status'
import { ModalTradeSuccess } from '@/widgets/modals/modal-trade-success/modal-trade-success'
import { ModalVisualSettings } from '@/widgets/modals/modal-visual-settings/modal-visual-settings'
import { ModalWaitingTradeOffer } from '@/widgets/modals/modal-waiting-trade-offer/modal-waiting-trade-offer'
import { ModalWelcome } from '@/widgets/modals/modal-welcome/modal-welcome'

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
			<ModalAddFundsToMarket />
			<ModalCannotAcceptBet />
			<ModalConsentDataCollection />
			<ModalBotsList />
			<ModalItemStatusCheck />
			<ModalVisualSettings />
			<ModalTradeSuccess />
			<ModalRandomBoxWin />
			<ModalSubscriptionPayment />
			<ModalTradeProcess />
			<ModalTradeStatus />
			<ModalWelcome />
			<ModalSubscription />
			<ModalTwoFactor />
			<ModalPaymentTrade />
			<ModalPaymentMarket />
			<ModalProduct />
			<ModalProductSell />
		</div>
	)
}
