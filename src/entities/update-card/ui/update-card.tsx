import { useUpdateStore } from '../model/store'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC } from 'react'
import { useShallow } from 'zustand/react/shallow'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import SpeakerPic from '@/shared/assets/images/speaker.png'
import Button from '@/shared/ui/button/button'

import cls from './update-card.module.sass'

interface UpdateCardProps {
	className?: string
}

export const UpdateCard: FC<UpdateCardProps> = ({ className }) => {
	const t = useTranslations()
	const [cardIsActive, setCardIsIsActive] = useUpdateStore(
		useShallow(state => [state.cardIsActive, state.setCardIsIsActive])
	)

	return (
		<AnimatePresence>
			{cardIsActive && (
				<motion.div
					exit={{ opacity: 0, scale: 0.8 }}
					className={clsx(cls.base, className)}
				>
					<div className={cls.backdrop}></div>
					<div className={cls.backshape}>
						<Image
							src={SpeakerPic}
							width={129}
							height={142}
							alt='speaker'
						/>
					</div>
					<Button
						theme='transparent'
						onPress={() => setCardIsIsActive(false)}
						classNames={{ base: cls.close }}
					>
						<IconClose className={cls.close_icon} />
					</Button>
					<div className={cls.content}>
						<div className={cls.title}>Обновление 2.47</div>
						<div className={cls.desc}>
							Легендарное обновление уже доступно на нашей площадке, выбирай то, что нужно именно тебе!
						</div>
						<Button
							theme='primary-gradient'
							classNames={{ base: cls.btn }}
						>
							{t('labels.read_full')} ›
						</Button>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	)
}
