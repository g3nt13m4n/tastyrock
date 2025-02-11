'use client'

import { useDebounceFn } from 'ahooks'
import { useCallback, useEffect, useState } from 'react'

type Options = {
	wait: number
}

type StoreUpdater<S, A extends any[]> = ((store: S, ...args: A) => void) | ((store: S) => void)

export const useDebounceStore = <S, A extends any[] = []>(
	store: S,
	setStore: StoreUpdater<S, A>,
	options?: Options
): [S, (store: S, ...args: A) => void] => {
	const [state, setState] = useState<S>(store)

	const { run: debouncedUpdate } = useDebounceFn((value: S, ...args: A) => (setStore as any)(value, ...args), {
		wait: options?.wait || 300
	})

	const handleChange = useCallback(
		(value: S, ...args: A) => {
			setState(value)
			debouncedUpdate(value, ...args)
		},
		[debouncedUpdate]
	)

	useEffect(() => setState(store), [store])

	return [state, handleChange]
}
