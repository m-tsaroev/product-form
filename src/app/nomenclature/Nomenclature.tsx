'use client'

import { useEffect } from 'react'
import { toast } from 'sonner'

import { ProductTable } from '@/components/ui/ProductTable'
import { useNomenclaturs } from '@/hooks/useNomeclaturs'

import { cutString } from '@/shared/utils/cutString'

const Nomenclature = () => {
	const { isFetching, isPending, data, error } = useNomenclaturs()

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
