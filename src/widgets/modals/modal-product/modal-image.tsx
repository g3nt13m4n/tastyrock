'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, MouseEvent, useRef, useState } from 'react'

import { useAppResponsive } from '@/shared/lib/use-responsive'

import cls from './modal-product.module.sass'

interface ModalProductImageProps {
	className?: string
	zoomCoef?: number
}

export const ModalProductImage: FC<ModalProductImageProps> = ({ className, zoomCoef = 2.5 }) => {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const [transform, setTransform] = useState('')
	const [isHovered, setIsHovered] = useState(false)
	const breakpoints = useAppResponsive()

	const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
		if (!containerRef.current || !breakpoints['2md']) return

		const { left, top, width, height } = containerRef.current.getBoundingClientRect()
		const x = Math.round(((e.clientX - left) / width - 0.5) * -100)
		const y = Math.round(((e.clientY - top) / height - 0.5) * -100)

		setTransform(`scale(${zoomCoef}) translate(${x}%, ${y}%)`)
	}

	const resetTransform = () => {
		setTransform('')
		setIsHovered(false)
	}

	return (
		<div
			ref={containerRef}
			className={clsx(cls.image_wrapper, className)}
			onMouseEnter={() => breakpoints['2md'] && setIsHovered(true)}
			onMouseLeave={resetTransform}
			onMouseMove={handleMouseMove}
		>
			<Image
				src='/images/skin-knife-large-example.png'
				width={1380}
				height={978}
				alt='skin'
				className={cls.image}
				style={{
					transform: isHovered ? transform : 'none',
					transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.3s ease-out'
				}}
			/>
		</div>
	)
}
