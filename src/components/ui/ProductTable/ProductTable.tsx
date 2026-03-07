'use client'

import {
	ColumnDef,
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	useReactTable
} from '@tanstack/react-table'
import { AnimatePresence } from 'framer-motion'
import { useState } from 'react'

import { DeleteRowsButton } from '@/components/ui/ProductTable/components/DeleteRowsButton'
import { ProductActionsDropdown } from '@/components/ui/ProductTable/components/ProductActionsDropdown'
import { ProductFilter } from '@/components/ui/ProductTable/components/ProductFilter'
import { ProductPagination } from '@/components/ui/ProductTable/components/ProductPagination'
import { Checkbox } from '@/components/ui/checkbox'
import { Spinner } from '@/components/ui/spinner'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow
} from '@/components/ui/table'

import { INomenclature } from '@/shared/types/nomenclature.types'

export const columns: ColumnDef<INomenclature>[] = [
	{
		id: 'select',
		header: ({ table }) => (
			<Checkbox
				checked={
					table.getIsAllPageRowsSelected() ||
					(table.getIsSomePageRowsSelected() && 'indeterminate')
				}
				onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
				aria-label='Select all'
			/>
		),
		cell: ({ row }) => (
			<Checkbox
				checked={row.getIsSelected()}
				onCheckedChange={value => row.toggleSelected(!!value)}
				aria-label='Select row'
			/>
		),
		enableSorting: false,
		enableHiding: false
	},

	{
		accessorKey: 'type',
		header: 'Тип'
	},
	{
		accessorKey: 'name',
		header: 'Имя'
	},
	{
		accessorKey: 'description_long',
		header: 'Описание'
	}
]

interface DataTableProps {
	data?: INomenclature[]
	count?: number
	isLoading: boolean
}

const ProductTable = (props: DataTableProps) => {
	const { data, isLoading, count } = props

	const [rowSelection, setRowSelection] = useState({})

	const table = useReactTable({
		data: data ?? [],
		columns,
		getFilteredRowModel: getFilteredRowModel(),
		getCoreRowModel: getCoreRowModel(),
		onRowSelectionChange: setRowSelection,
		state: {
			rowSelection
		}
	})

	return (
		<div>
			<ProductFilter />
			<div className='flex items-center w-full gap-x-4'>
				<AnimatePresence>
					<DeleteRowsButton
						ids={table
							.getFilteredSelectedRowModel()
							.rows.map(item => String(item.original.id))}
						resetFn={() => {
							table.resetRowSelection()
						}}
					/>
				</AnimatePresence>
				<div className='overflow-hidden rounded-md border w-full'>
					<Table>
						<TableHeader>
							{table.getHeaderGroups().map(headerGroup => (
								<TableRow key={headerGroup.id}>
									{headerGroup.headers.map(header => {
										return (
											<TableHead key={header.id}>
												{header.isPlaceholder
													? null
													: flexRender(
															header.column.columnDef.header,
															header.getContext()
														)}
											</TableHead>
										)
									})}
									<TableHead>Действия</TableHead>
								</TableRow>
							))}
						</TableHeader>
						{!isLoading && (
							<TableBody>
								{table.getRowModel().rows?.length ? (
									table.getRowModel().rows.map(row => (
										<TableRow
											key={row.id}
											data-state={row.getIsSelected() && 'selected'}
										>
											{row.getVisibleCells().map(cell => (
												<TableCell key={cell.id}>
													{flexRender(
														cell.column.columnDef.cell,
														cell.getContext()
													)}
												</TableCell>
											))}
											<TableCell>
												<ProductActionsDropdown data={row.original} />
											</TableCell>
										</TableRow>
									))
								) : (
									<TableRow>
										<TableCell
											colSpan={columns.length}
											className='h-24 text-center'
										>
											No results.
										</TableCell>
									</TableRow>
								)}
							</TableBody>
						)}
					</Table>
				</div>
			</div>
			{!isLoading && <ProductPagination count={count} />}
			{isLoading && (
				<div className='h-24 text-center flex w-full justify-center items-center'>
					<Spinner className='size-6' />
				</div>
			)}
		</div>
	)
}

export { ProductTable }
