'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'

import { ProductTable } from '@/components/ui/ProductTable'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { useNomenclatursFiltersStore } from '@/store/nomenclatursFilters'

import { useCreateNomenclatureForm } from '@/hooks/useCreateNomenclatureForm'
import { useNomenclaturs } from '@/hooks/useNomeclaturs'

import { INomenclature } from '@/shared/types/nomenclature.types'
import { cutString } from '@/shared/utils/cutString'

const Nomenclature = () => {
	const { isFetching, isPending, data, error } = useNomenclaturs()
	const { setName, reset } = useNomenclatursFiltersStore(store => store)
	const { mutate } = useCreateNomenclatureForm()

	const [value, setValue] = useState('')

	useEffect(() => {
		if (error) {
			toast.error(error?.message)
		}
	}, [error])

	return (
		<div className='container mx-auto py-10'>
			<ProductTable
				isLoading={isFetching || isPending}
				data={data?.result.map(nomen => ({
					...nomen,
					type: nomen.type ?? 'Не указан',
					description_long: cutString(nomen.description_long) ?? 'Не указано'
				}))}
				count={data?.count}
			/>
		</div>
	)
}

export { Nomenclature }
