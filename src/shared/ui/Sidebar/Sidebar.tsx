'use client'

import { useParams } from 'next/navigation'
import { FC } from 'react'

interface SidebarProps {
	className?: string
}

export const Sidebar: FC<SidebarProps> = ({ className }) => {
	return <div className={className}></div>
}
