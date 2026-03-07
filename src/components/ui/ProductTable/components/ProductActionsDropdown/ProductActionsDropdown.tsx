'use client'

import { MoreHorizontal } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

import { useDialogsModalsStore } from '@/store/dialogsModals'

import { useNomenclaturs } from '@/hooks/useNomeclaturs'

import { INomenclature } from '@/shared/types/nomenclature.types'

const ProductActionsDropdown = (props: { data: INomenclature }) => {
	const { deleteNomen } = useNomenclaturs()

	const setId = useDialogsModalsStore(state => state.setId)

	const { data } = props

	const onEditButtonClick = () => {
		setId(String(data.id))
	}

	const onDeleteButtonClick = () => {
		deleteNomen([String(data.id)])
	}

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant='ghost' className='h-8 w-8 p-0'>
					<span className='sr-only'>Open menu</span>
					<MoreHorizontal className='h-4 w-4' />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align='end'>
				<DropdownMenuLabel>Действия</DropdownMenuLabel>
				<DropdownMenuItem onClick={onEditButtonClick}>
					Изменить
				</DropdownMenuItem>
				<DropdownMenuItem onClick={onDeleteButtonClick}>
					Удалить
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export { ProductActionsDropdown }
