import { ReactNode } from 'react'

export interface IStepItem {
	id: string
	status: 'done' | 'current' | 'wait'
	content: ReactNode
}
