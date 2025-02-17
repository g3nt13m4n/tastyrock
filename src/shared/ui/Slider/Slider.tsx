import { Slider as NextSlider, SliderValue } from '@nextui-org/react'
import { FC, ReactNode } from 'react'
import { VariantProps, tv } from 'tailwind-variants'

import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './slider.module.sass'

const sliderVariants = tv({
	variants: {
		theme: {
			primary: cls.theme_primary
		}
	},
	defaultVariants: {
		theme: 'primary'
	}
})

type SliderStepMark = {
	value: number
	label: string
}

type ClassnamesKeys =
	| 'base'
	| 'filler'
	| 'labelWrapper'
	| 'label'
	| 'value'
	| 'thumb'
	| 'step'
	| 'mark'
	| 'track'
	| 'trackWrapper'
	| 'tooltipBase'
	| 'tooltipContent'
	| 'tooltipArrow'

interface TooltipProps {
	isTooltipOpen?: boolean
	offset?: number
	placement?: 'top' | 'bottom'
}

interface SliderProps extends VariantProps<typeof sliderVariants> {
	value: SliderValue
	defaultValue?: SliderValue
	label?: ReactNode
	minValue: number
	maxValue: number
	marks?: SliderStepMark[]
	disableThumbScale?: boolean
	showTooltip?: boolean
	tooltipProps?: TooltipProps
	step?: number
	showSteps?: boolean
	classNames?: ClassnamesConfig<ClassnamesKeys>
	formatOptions?: Intl.NumberFormatOptions
	tooltipValueFormatOptions?: Intl.NumberFormatOptions
	ariaLabel?: string
	hideValue?: boolean
	onChange?: (value: SliderValue) => void
	onChangeEnd?: (value: SliderValue) => void
	getValue?: (value: SliderValue) => string
}

export const Slider: FC<SliderProps> = props => {
	const {
		value,
		defaultValue,
		minValue,
		maxValue,
		marks,
		label,
		disableThumbScale,
		showTooltip,
		tooltipProps,
		step,
		showSteps,
		classNames,
		formatOptions,
		tooltipValueFormatOptions,
		ariaLabel,
		hideValue,
		onChange,
		onChangeEnd,
		getValue
	} = props

	return (
		<NextSlider
			aria-label={ariaLabel || 'slider'}
			label={label}
			maxValue={maxValue}
			minValue={minValue}
			defaultValue={defaultValue}
			value={value}
			onChange={onChange}
			onChangeEnd={onChangeEnd}
			getValue={getValue}
			hideValue={hideValue}
			step={step}
			showSteps={showSteps}
			showTooltip={showTooltip}
			disableThumbScale={disableThumbScale}
			formatOptions={formatOptions}
			tooltipValueFormatOptions={tooltipValueFormatOptions}
			marks={marks}
			classNames={{
				base: [cls.base, sliderVariants(props), classNames?.base],
				filler: [cls.filler, classNames?.filler],
				labelWrapper: [cls.label_wrapper, classNames?.labelWrapper],
				label: [cls.label, classNames?.label],
				value: [cls.value, classNames?.value],
				thumb: [cls.thumb, classNames?.thumb],
				step: [cls.step, classNames?.step],
				mark: [cls.mark, classNames?.mark],
				track: [cls.track, classNames?.track],
				trackWrapper: [cls.track_wrapper, classNames?.trackWrapper]
			}}
			tooltipProps={{
				isOpen: tooltipProps?.isTooltipOpen,
				offset: tooltipProps?.offset,
				placement: tooltipProps?.placement || 'bottom',
				classNames: {
					base: [cls.tooltip_base, classNames?.tooltipBase],
					content: [cls.tooltip_content, classNames?.tooltipContent],
					arrow: [cls.tooltip_arrow, classNames?.tooltipArrow]
				}
			}}
		/>
	)
}
