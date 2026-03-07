'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select'

import { useNomenclatursFiltersStore } from '@/store/nomenclatursFilters'

import { CATEGORIES, NOMEN_TYPES } from '@/shared/constants/selects.constans'

const ProductFilter = () => {
	const [nameValue, setNameValue] = useState('')
	const [descriptionValue, setDescriptionValue] = useState('')
	const [categoryValue, setCategoryValue] = useState<number | null>(null)

	const { setName, setDescriptionLong, setGlobalCategoryId, reset } =
		useNomenclatursFiltersStore(state => state)

	const onClearButtonClick = () => {
		setNameValue('')
		setDescriptionValue('')
		setCategoryValue(null)
		reset()
	}

	const onSearchButtonClick = () => {
		setName(nameValue)
		setDescriptionLong(descriptionValue)
		setGlobalCategoryId(categoryValue)
	}

	return (
		<div className='flex items-center py-4 flex-wrap gap-3'>
			<Input
				className='max-w-sm'
				placeholder='Название'
				value={nameValue}
				onChange={e => setNameValue(e.target.value)}
			/>
			<Input
				className='max-w-sm'
				placeholder='Описание'
				value={descriptionValue}
				onChange={e => setDescriptionValue(e.target.value)}
			/>

			<Select
				value={categoryValue?.toString() || ''}
				onValueChange={value => setCategoryValue(value ? Number(value) : null)}
			>
				<SelectTrigger className='max-w-sm'>
					<SelectValue placeholder='Выберите тип' />
				</SelectTrigger>
				<SelectContent>
					{NOMEN_TYPES.map(nom => (
						<SelectItem key={nom.value} value={nom.value.toString()}>
							{nom.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			<Select
				value={categoryValue?.toString() || ''}
				onValueChange={value => setCategoryValue(value ? Number(value) : null)}
			>
				<SelectTrigger className='max-w-sm'>
					<SelectValue placeholder='Выберите категорию' />
				</SelectTrigger>
				<SelectContent>
					{CATEGORIES.map(nom => (
						<SelectItem key={nom.value} value={nom.value.toString()}>
							{nom.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			<Button type='button' variant='outline' onClick={onClearButtonClick}>
				Очистить
			</Button>
			<Button type='button' onClick={onSearchButtonClick}>
				Найти
			</Button>
		</div>
	)
}

export { ProductFilter }
