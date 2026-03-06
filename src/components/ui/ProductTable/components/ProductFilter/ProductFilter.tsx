'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { useNomenclatursFiltersStore } from '@/store/nomenclatursFilters'

const ProductFilter = () => {
	const [nameValue, setNameValue] = useState('')
	const [descriptionValue, setDescriptionValue] = useState('')
	const [categoryValue, setCategoryValue] = useState('')

	const { setName, setDescriptionLong, setGlobalCategoryId, reset } =
		useNomenclatursFiltersStore(state => state)

	const onClearButtonClick = () => {
		setNameValue('')
		setDescriptionValue('')
		setCategoryValue('')
    
    reset()
	}

	const onSearcButtonClick = () => {
		setName(nameValue)
		setDescriptionLong(descriptionValue)
		setCategoryValue(categoryValue)
	}

	return (
		<div className='flex items-center py-4 flex-wrap gap-3'>
			<Input
				className='max-w-sm'
				placeholder='Название'
				value={nameValue}
				onChange={e => {
					setNameValue(e.target.value)
				}}
			/>
			<Input
				className='max-w-sm'
				placeholder='Описание'
				value={descriptionValue}
				onChange={e => {
					setDescriptionValue(e.target.value)
				}}
			/>
			<Input
				className='max-w-sm'
				placeholder='Категория товара'
				value={categoryValue}
				onChange={e => {
					setCategoryValue(e.target.value)
				}}
			/>
			<Button type='button' variant={'outline'} onClick={onClearButtonClick}>
				Очистить
			</Button>
			<Button type='button' onClick={onSearcButtonClick}>
				Найти
			</Button>
		</div>
	)
}

export { ProductFilter }
