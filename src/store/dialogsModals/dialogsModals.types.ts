interface IStoreState {
	isCreateFormOpen: boolean
	isEditFormOpen: boolean
	id: string | null
}

interface IStoreActions {
	close: () => void
	open: () => void
	openEditForm: () => void
	setId: (id?: string) => void
}

type StoreParams = IStoreState & IStoreActions

export type { StoreParams }
