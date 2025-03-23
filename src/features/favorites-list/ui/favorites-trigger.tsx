import { useFavoriteStore } from '../model/model/store'
import { FC } from 'react'

import { FavoriteButton } from '@/shared/ui/favorite-button/favorite-button'

interface FavoritesTriggerProps {
	className?: string
}

export const FavoritesTrigger: FC<FavoritesTriggerProps> = ({ className }) => {
	const [active, setIsActive] = useFavoriteStore(state => [state.active, state.setIsActive])
	return (
		<FavoriteButton
			isActive={active}
			setIsActive={() => setIsActive(!active)}
			className={className}
		/>
	)
}
