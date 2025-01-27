import { Chip as NChip } from '@nextui-org/react'
import { FC, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './Chip.module.sass'

const chipVariants = tv({
	variants: {
		theme: {
			['green']: cls.green,
			['purple']: cls.purple,
			['purple-2']: cls.purple_2
		}
	}
})

type ClassnamesKeys = 'base' | 'content'

interface ChipProps extends VariantProps<typeof chipVariants> {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	startContent?: ReactNode
	endContent?: ReactNode
	children?: ReactNode
}

export const Chip: FC<ChipProps> = ({ classNames, children, startContent, endContent, ...props }) => {
	return (
		<NChip
			startContent={startContent}
			endContent={endContent}
			classNames={{
				base: [classNames?.base, chipVariants(props)],
				content: classNames?.content
			}}
		>
			{children}
		</NChip>
	)
}
