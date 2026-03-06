import { create } from 'zustand'

import { StoreParams } from './nomenclatursFilters.types'

export const useNomenclatursFiltersStore = create<StoreParams>(set => ({
	name: null,
	description_long: null,
	global_category_id: null,
	chatting_percent: null,
	has_photo: null,
	limit: 10,
	offset: 0,
	setName: (name: string | null) => set(() => ({ name })),
	setDescriptionLong: (description_long?: string | null) =>
		set(() => ({ description_long })),
	setGlobalCategoryId: (global_category_id?: number | null) =>
		set(() => ({ global_category_id })),
	setChattingPercent: (chatting_percent?: number | null) =>
		set(() => ({ chatting_percent })),
	setHasPhoto: (has_photo?: boolean | null) => set(() => ({ has_photo })),
	setLimit: (limit: number) => set(() => ({ limit })),
	setPage: (page: number) =>
		set(state => {
			return {
				offset: state.limit * (page - 1)
			}
		}),
	reset: () =>
		set(() => ({
			name: null,
			description_long: null,
			global_category_id: null,
			chatting_percent: null,
			has_photo: null
		}))
}))
