import { Accordion, AccordionItem } from '@heroui/react'
import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import IconAngleDown from '@/shared/assets/icons/icon-angle-down.svg'
import IconCart from '@/shared/assets/icons/icon-cart.svg'
import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './cart-accordion.module.sass'

type ClassnamesKeys =
	| 'base_wrapper'
	| 'base'
	| 'content'
	| 'heading'
	| 'indicator'
	| 'start_content'
	| 'title_wrapper'
	| 'title'
	| 'subtitle'
	| 'trigger'

interface CartAccordionProps {
	className?: string
	title?: string
	total?: string
	count?: number
	classNames?: ClassnamesConfig<ClassnamesKeys>
	children?: ReactNode
}

export const CartAccordion: FC<CartAccordionProps> = ({ classNames, title, total, count, children }) => {
	return (
		<Accordion
			className={clsx('p-0', classNames?.base_wrapper)}
			hideIndicator
		>
			<AccordionItem
				title={
					<>
						<div className={clsx(cls.indicator, classNames?.indicator)}>
							<IconAngleDown />
						</div>
						<div className={cls.title_text}>{title}</div>
						<div className={clsx('ml-auto', cls.total)}>{total}</div>
						<div className={cls.icon}>
							<IconCart />
							{count && <span className={cls.count}>{count}</span>}
						</div>
					</>
				}
				aria-label={title}
				classNames={{
					base: [cls.base, classNames?.base, 'base'],
					content: [cls.content, classNames?.content, 'content'],
					heading: [cls.heading, classNames?.heading, 'heading'],
					indicator: [cls.indicator, classNames?.indicator, 'indicator'],
					startContent: [cls.start_content, classNames?.start_content, 'startContent'],
					titleWrapper: [cls.title_wrapper, classNames?.title_wrapper, 'titleWrapper'],
					title: [cls.title, classNames?.title, 'title'],
					subtitle: [cls.subtitle, classNames?.subtitle, 'subtitle'],
					trigger: [cls.trigger, classNames?.trigger, 'trigger']
				}}
			>
				<div>{children}</div>
			</AccordionItem>
		</Accordion>
	)
}
