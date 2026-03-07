import { useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'

import { useNomenclatursFiltersStore } from '@/store/nomenclatursFilters'

import { INomenclatureResponse } from '@/shared/types/nomenclature.types'

import { nomenclatureService } from '@/sevices/nomenclature.service'

export const useNomenclaturs = () => {
	const {
		name,
		description_long,
		global_category_id,
		chatting_percent,
		has_photo,
		limit,
		offset
	} = useNomenclatursFiltersStore(state => state)

	const { isPending, isFetching, data, error, refetch } =
		useQuery<INomenclatureResponse>({
			queryKey: [
				'numenclature',
				{
					name,
					description_long,
					global_category_id,
					chatting_percent,
					has_photo,
					limit,
					offset
				}
			],
			queryFn: () =>
				nomenclatureService.getNomenclaturs({
					name,
					description_long,
					global_category_id,
					chatting_percent,
					has_photo,
					limit,
					offset
				}),
			retry: 2
		})

	const { mutate: deleteNomen } = useMutation({
		mutationKey: ['nomenclatur-delete'],
		mutationFn: (id: string) => nomenclatureService.deleteNomenclature(id),
		onSuccess(data) {
			toast.success(`Номенклатура ${data[0].name} был успешно удалена`)
			refetch()
		},
		onError(error) {
			toast.error(error.message)
		}
	})

	return { isPending, isFetching, data, error, deleteNomen, refetch }
}
