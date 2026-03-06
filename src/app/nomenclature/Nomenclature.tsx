'use client'

import { Plus } from 'lucide-react'
import { useEffect } from 'react'
import { toast } from 'sonner'

import { ProductForm } from '@/components/ui/ProductForm'
import { ProductFormModal } from '@/components/ui/ProductFormModal'
import { ProductTable } from '@/components/ui/ProductTable'
import { Button } from '@/components/ui/button'

import { useDialogsModalsStore } from '@/store/dialogsModals'

import { useNomenclaturs } from '@/hooks/useNomeclaturs'

import { cutString } from '@/shared/utils/cutString'

const Nomenclature = () => {
	const { isFetching, isPending, data, error } = useNomenclaturs()
	const { isCreateFormOpen, close, open } = useDialogsModalsStore(
		state => state
	)

	const onChangeOpenModalForm = () => {
		if (isCreateFormOpen) {
			close()
		} else {
			open()
		}
	}

	useEffect(() => {
		if (error) {
			toast.error(error?.message)
		}
	}, [error])

	return (
		<div className='container mx-auto py-10'>
			<Button onClick={() => open()}>
				<Plus />
				<span>Create product</span>
			</Button>
			<ProductTable
				isLoading={isFetching || isPending}
				data={data?.result.map(nomen => ({
					...nomen,
					type: nomen.type ?? 'Не указан',
					description_long: cutString(nomen.description_long) ?? 'Не указано'
				}))}
				count={data?.count}
			/>

			<ProductFormModal
				open={isCreateFormOpen}
				onOpenChange={onChangeOpenModalForm}
			/>
		</div>
	)
}

export { Nomenclature }
