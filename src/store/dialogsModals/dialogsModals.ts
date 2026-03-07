import { create } from 'zustand'

import { StoreParams } from './dialogsModals.types'

export const useDialogsModalsStore = create<StoreParams>(set => ({
	id: null,
	isCreateFormOpen: false,
	isEditFormOpen: false,

	close: () =>
		set(() => ({
			isCreateFormOpen: false,
			isEditFormOpen: false,
			id: null
		})),
	open: () =>
		set(() => ({
			isCreateFormOpen: true
		})),
	openEditForm: () =>
		set(() => ({
			isEditFormOpen: true
		})),

	setId: (id?: string) => set(() => ({ id: id ?? null }))
}))
