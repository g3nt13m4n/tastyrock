import { Chip as NChip } from '@nextui-org/react'
import { FC, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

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

interface ClassnamesConfig {
	base?: string | string[]
	content?: string | string[]
}

interface ChipProps extends VariantProps<typeof chipVariants> {
	classNames?: ClassnamesConfig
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
