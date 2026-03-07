'use client'

import { ProductEditForm } from '@/components/ui/ProductEditForm/ProductEditForm'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle
} from '@/components/ui/dialog'

interface ProductFormModalProps {
	id: string | null
	onOpenChange: (open: boolean) => void
	open: boolean
}

const ProductEditFormModal = (props: ProductFormModalProps) => {
	const { id, onOpenChange, open } = props

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className='sm:max-w-200 max-h-[80vh] overflow-y-auto'>
				<DialogHeader>
					<DialogTitle>Создание номенклатуры</DialogTitle>
					<DialogDescription>
						Заполните форму для создания номенклатуры
					</DialogDescription>
				</DialogHeader>
				{id !== null && <ProductEditForm id={id} />}
			</DialogContent>
		</Dialog>
	)
}

export { ProductEditFormModal }
