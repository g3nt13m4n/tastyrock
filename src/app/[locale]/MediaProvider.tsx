'use client'

import React from 'react'

import { MediaContextProvider } from '@/shared/ui/media/media'

interface Props {
	children: React.ReactNode
}

export const MediaProvider = ({ children }: Props) => {
	return <MediaContextProvider>{children}</MediaContextProvider>
}
