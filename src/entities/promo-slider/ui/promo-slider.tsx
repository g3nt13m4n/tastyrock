'use client'

import { config } from '../model/config'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import cls from './promo-slider.module.sass'

interface PromoSliderProps {
	className?: string
}

export const PromoSlider: FC<PromoSliderProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<Swiper
			className={clsx(cls.base, className)}
			direction={'vertical'}
			pagination={{
				clickable: true,
				dynamicBullets: true
			}}
			loop
			autoplay={{
				delay: 5000,
				pauseOnMouseEnter: true
			}}
			modules={[Pagination, Autoplay]}
		>
			{config.map(item => (
				<SwiperSlide key={item.key}>{item.component}</SwiperSlide>
			))}
		</Swiper>
	)
}
