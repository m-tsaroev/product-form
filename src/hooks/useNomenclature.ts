import { useQuery } from '@tanstack/react-query'

import { INomenclature } from '@/shared/types/nomenclature.types'

import { nomenclatureService } from '@/sevices/nomenclature.service'

export const useNomeclature = (id: string) => {
	const {data, isPending, isFetching, error} = useQuery<INomenclature>({
		queryKey: ['nomeclature'],
		queryFn: () => nomenclatureService.getNomenclature(id),
    retry: 2
	})

  return {data, isPending, isFetching, error}
}
