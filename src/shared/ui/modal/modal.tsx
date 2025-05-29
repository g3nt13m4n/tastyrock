'use client'

import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react'
import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './modal.module.sass'

type ClassnamesKeys = 'base' | 'body' | 'header' | 'footer' | 'backdrop' | 'close_button' | 'wrapper'

interface ModalProps {
	isOpen: boolean
	onOpenChange: (isOpen: boolean) => void
	scrollBehavior?: 'normal' | 'inside' | 'outside'
	placement?: 'auto' | 'top' | 'center' | 'bottom'
	isDismissable?: boolean
	hideCloseButton?: boolean
	closeButton?: ReactNode
	classNames?: ClassnamesConfig<ClassnamesKeys>
	children?: ReactNode
}

export const AppModal: FC<ModalProps> = ({
	isOpen,
	onOpenChange,
	scrollBehavior,
	placement = 'center',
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
			scrollBehavior={scrollBehavior}
			placement={placement}
			isDismissable={isDismissable}
			hideCloseButton={hideCloseButton}
			closeButton={closeButton || <IconClose />}
			motionProps={{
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
			}}
			classNames={{
				base: clsx(cls.base, classNames?.base),
				body: clsx(cls.body, classNames?.body),
				header: clsx(cls.header, classNames?.header),
				footer: clsx(cls.footer, classNames?.footer),
				backdrop: clsx(cls.backdrop, classNames?.backdrop),
				closeButton: clsx(cls.close_button, classNames?.close_button),
				wrapper: clsx(cls.wrapper, classNames?.wrapper)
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
