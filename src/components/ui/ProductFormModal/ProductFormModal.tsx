'use client'

import { ProductForm } from '@/components/ui/ProductForm'
import {
	Dialog,
	DialogContent,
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
			<DialogContent className='sm:max-w-[800px] max-h-[80vh] overflow-y-auto'>
				<DialogHeader>
					<DialogTitle>Создание товара</DialogTitle>
				</DialogHeader>
				<ProductForm />
			</DialogContent>
		</Dialog>
	)
}
