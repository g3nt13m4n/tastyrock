'use client'

import { mediaStyles } from '@/shared/ui/media/media'

export const RootHead = () => {
	return (
		<head>
			<style
				key='fresnel-css'
				dangerouslySetInnerHTML={{ __html: mediaStyles }}
				type='text/css'
			/>
		</head>
	)
}
