import { AxiosResponse } from 'axios'

import {
	INomenclature,
	INomenclatureResponse
} from '@/shared/types/nomenclature.types'
import { INomenclatureBody } from '@/shared/types/nomenclatureBody.types'
import { INomenclatureFilters } from '@/shared/types/nomenclatureFilters.types'

import { nomenclatureAxios } from '@/lib/api'

class NomenclatureService {
	async getNomenclaturs(params?: INomenclatureFilters) {
		const response: AxiosResponse<INomenclatureResponse> =
			await nomenclatureAxios({
				params: params
			})

		return response.data
	}

	async getNomenclature(id: string) {
		const response: AxiosResponse<INomenclature> = await nomenclatureAxios({
			url: `${process.env.SERVER_URL}/api/v1/nomenclature/${id}/`
		})

		return response.data
	}

	async setNomenclature(data: [INomenclatureBody]) {
		const response: AxiosResponse<INomenclature> = await nomenclatureAxios({
			method: 'POST',
			data
		})

		return response.data
	}

	async deleteNomenclature(ids: string[]) {
		const response: AxiosResponse<[INomenclature]> = await nomenclatureAxios({
			method: 'DELETE',
			data: ids
		})

		return response.data
	}

	async editNomenclature(id: string, data: INomenclatureBody) {
		const response: AxiosResponse<INomenclature> = await nomenclatureAxios({
			url: `${process.env.SERVER_URL}/api/v1/nomenclature/${id}/`,
			method: 'PATCH',
			data
		})

		return response.data
	}
}

export const nomenclatureService = new NomenclatureService()
