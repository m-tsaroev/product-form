import { AxiosResponse } from 'axios'

import {
	INomenclature,
	INomenclatureResponse
} from '@/shared/types/nomenclature.types'
import { INomenclatureBody } from '@/shared/types/nomenclatureBody.types'
import { INomenclatureFilters } from '@/shared/types/nomenclatureFilters.types'

import { nomenclaureAxios } from '@/lib/api'

class NomenclatureService {
	async getNomenclature(params?: INomenclatureFilters) {
		const response: AxiosResponse<INomenclatureResponse> =
			await nomenclaureAxios({
				params: params
			})

		return response.data
	}

	async setNomenclature(data: [INomenclatureBody]) {
		const response: AxiosResponse<INomenclature> = await nomenclaureAxios({
			method: 'POST',
			data
		})

		return response.data
	}

	async deleteNomenclature(id: string) {
		const response: AxiosResponse<[INomenclature]> = await nomenclaureAxios({
			method: 'DELETE',
			data: [id]
		})

		return response.data
	}
}

export const nomenclatureService = new NomenclatureService()
