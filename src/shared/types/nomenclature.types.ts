interface INomenclature {
	name: string
	type?: 'product' | 'Не указан'
	description_short?: string
	description_long?: string | null
	code?: string
	unit?: number
	category?: number
	manufacturer?: number
	global_category_id?: number | null
	chatting_percent?: number | null
	cashback_type?: string
	cashback_value?: number
	external_id?: string
	tags?: string[]
	seo_title?: string
	marketplace_price: number
	seo_description?: string
	seo_keywords?: string[]
	production_time_min_from?: number
	production_time_min_to?: number
	address?: string
	latitude?: number
	longitude?: number
	video_link?: string
	id?: number
	unit_name?: string
	barcodes?: [string]
	prices?: [
		{
			price?: number
			price_type?: string
		}
	]
	balances?: [
		{
			warehouse_name?: string
			current_amount?: number
		}
	]
	attributes?: [
		{
			id?: number
			attribute_id?: number
			name?: string
			alias?: string
			value?: string
		}
	]
	photos?: []
	group_id?: number
	group_name?: string
	is_main?: true
	qr_hash?: string
	qr_url?: string
	updated_at?: number
	created_at?: number
}

interface INomenclatureResponse {
	result: INomenclature[]
	count: number
}

export type { INomenclature, INomenclatureResponse }
