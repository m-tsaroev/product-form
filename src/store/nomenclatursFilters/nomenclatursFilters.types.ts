import { INomenclatureFilters } from '@/shared/types/nomenclatureFilters.types'

interface IStoreActions {
	setName: (name: string | null) => void
	setDescriptionLong: (descriptionLong: string | null) => void
	setGlobalCategoryId: (globalCategoryId: number | null) => void
	setChattingPercent: (chattingPercent: number | null) => void
	setHasPhoto: (hasPhoto: boolean | null) => void
	setLimit: (limit: number) => void
	setPage: (page: number) => void
	reset: () => void
}

type StoreParams = INomenclatureFilters & IStoreActions

export type { StoreParams }
