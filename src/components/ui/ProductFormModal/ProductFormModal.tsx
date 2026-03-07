'use client'

import { ProductForm } from '@/components/ui/ProductForm'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle
} from '@/components/ui/dialog'

interface ProductFormModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
}

export function ProductFormModal({
	open,
	onOpenChange
}: ProductFormModalProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className='sm:max-w-200 max-h-[80vh] overflow-y-auto'>
				<DialogHeader>
					<DialogTitle>Создание номенклатуры</DialogTitle>
					<DialogDescription>
						Заполните форму для создания номенклатуры
					</DialogDescription>
				</DialogHeader>
				<ProductForm />
			</DialogContent>
		</Dialog>
	)
}
