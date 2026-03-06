interface IStoreState {
	isCreateFormOpen: boolean
}

interface IStoreActions {
	close: () => void
	open: () => void
}

type StoreParams = IStoreState & IStoreActions

export type { StoreParams }
