import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select'

import { useNomenclatursFiltersStore } from '@/store/nomenclatursFilters'

const ProductPagination = (props: { count?: number }) => {
	const { count } = props

	const { setLimit, limit, setPage, offset } = useNomenclatursFiltersStore(
		state => state
	)

	const [pagesCount, setPagesCount] = useState(0)
	const [currentPage, setCurrentPage] = useState(0)

	const onPrevButtonClick = () => {
		setPage(currentPage - 1)

		console.log(offset)
	}

	const onNextButtonClick = () => {
		setPage(currentPage + 1)

		console.log(offset)
	}

	const onLimitChange = (value: string) => {
		setLimit(Number(value))
	}

	useEffect(() => {
		if (count) {
			setCurrentPage(Math.ceil((offset + 1) / limit))
			setPagesCount(Math.ceil(count / limit))
		}
	}, [count, limit, offset])

	return (
		<div className='flex items-center justify-end space-x-6 py-4'>
			<div className='flex items-center justify-between'>
				<div className='flex items-center gap-2'>
					<span className='text-sm text-muted-foreground'>
						Строк на странице:
					</span>
					<Select value={limit.toString()} onValueChange={onLimitChange}>
						<SelectTrigger className='w-[80px]'>
							<SelectValue placeholder={limit} />
						</SelectTrigger>
						<SelectContent>
							{[5, 10, 20, 50, 100].map(size => (
								<SelectItem key={size} value={size.toString()}>
									{size}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
			</div>
			<div>
				Стрница {currentPage} из {pagesCount}
			</div>
			<div className='flex items-center space-x-2'>
				<Button variant='outline' size='sm' onClick={onPrevButtonClick}>
					Previous
				</Button>
				<Button variant='outline' size='sm' onClick={onNextButtonClick}>
					Next
				</Button>
			</div>
		</div>
	)
}

export { ProductPagination }
