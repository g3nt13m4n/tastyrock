'use client'

import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react'
import clsx from 'clsx'
import { MotionProps } from 'motion/react'
import { FC, ReactNode } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './modal.module.sass'

type ClassnamesKeys = 'base' | 'body' | 'header' | 'footer' | 'backdrop' | 'close_button' | 'wrapper'

interface ModalProps {
	isOpen: boolean
	onOpenChange: (isOpen: boolean) => void
	placement?: 'center' | 'auto' | 'top' | 'bottom' | 'bottom-center' | 'top-center' | undefined
	scrollBehavior?: 'normal' | 'inside' | 'outside'
	isDismissable?: boolean
	hideCloseButton?: boolean
	closeButton?: ReactNode
	classNames?: ClassnamesConfig<ClassnamesKeys>
	children?: ReactNode
}

const motionProps = {
	variants: {
		enter: {
			opacity: 1,
			scale: 1,
			transition: {
				duration: 0.1,
				ease: 'easeOut'
			}
		},
		exit: {
			opacity: 0,
			scale: 0.95,
			transition: {
				duration: 0.1,
				ease: 'easeIn'
			}
		}
	}
} satisfies MotionProps

export const AppModal: FC<ModalProps> = ({
	isOpen,
	onOpenChange,
	scrollBehavior = 'outside',
	placement,
	isDismissable,
	hideCloseButton,
	closeButton,
	classNames,
	children
}) => {
	return (
		<Modal
			isOpen={isOpen}
			onOpenChange={onOpenChange}
			placement={placement}
			scrollBehavior={scrollBehavior}
			isDismissable={isDismissable}
			hideCloseButton={hideCloseButton}
			closeButton={closeButton || <IconClose />}
			motionProps={motionProps}
			classNames={{
				base: clsx(cls.base, classNames?.base),
				body: clsx(cls.body, classNames?.body, 'justify-start'),
				header: clsx(cls.header, classNames?.header),
				footer: clsx(cls.footer, classNames?.footer),
				backdrop: clsx(cls.backdrop, classNames?.backdrop),
				closeButton: clsx(cls.close_button, classNames?.close_button),
				wrapper: clsx(cls.wrapper, classNames?.wrapper, 'scrollbar-1')
			}}
		>
			<ModalContent>
				{onClose => (
					<>
						<ModalBody>{children}</ModalBody>
					</>
				)}
			</ModalContent>
		</Modal>
	)
}
