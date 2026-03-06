import { create } from 'zustand'

import { StoreParams } from './dialogsModals.types'

export const useDialogsModalsStore = create<StoreParams>(set => ({
	isCreateFormOpen: false,
	close: () =>
		set(() => ({
			isCreateFormOpen: false
		})),

	open: () => set(() => ({ isCreateFormOpen: true }))
}))
