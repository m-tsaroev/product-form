import { INomenclature } from '@/shared/types/nomenclature.types'

interface INomenclatureFilters extends Pick<
	INomenclature,
	'description_long' | 'global_category_id' | 'chatting_percent'
> {
	name?: string | null
	has_photo?: boolean | null
  limit: number
  offset: number
}

export type { INomenclatureFilters }
