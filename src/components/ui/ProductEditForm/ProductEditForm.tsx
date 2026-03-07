import { Star } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

import { useDialogsModalsStore } from '@/store/dialogsModals'

import { useEditForm } from '@/hooks/useEditForm'

import {
	CASHBACK_TYPES,
	CATEGORIES,
	NOMEN_TYPES,
	UNITS
} from '@/shared/constants/selects.constans'

interface IProductEditFormProps {
	id: string
}

const ProductEditForm = (props: IProductEditFormProps) => {
	const { id } = props

	const { onSubmit, form, generateSEO, improveDescription } = useEditForm(id)

	const close = useDialogsModalsStore(state => state.close)

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
				<Card>
					<CardHeader>
						<CardTitle>Основная информация</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='name'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Название *</FormLabel>
										<FormControl>
											<Input placeholder='Например, Смартфон X' {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='type'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Тип</FormLabel>
										<Select
											onValueChange={field.onChange}
											defaultValue={field.value}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder='Выберите тип' />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{NOMEN_TYPES.map(nom => (
													<SelectItem
														key={nom.value}
														value={nom.value.toString()}
													>
														{nom.label}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='code'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Артикул</FormLabel>
										<FormControl>
											<Input placeholder='ART-001' {...field} />
										</FormControl>
									</FormItem>
								)}
							/>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Описания</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<FormField
							control={form.control}
							name='description_short'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Краткое описание</FormLabel>
									<FormControl>
										<Textarea placeholder='Кратко о товаре' {...field} />
									</FormControl>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='description_long'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Полное описание</FormLabel>
									<FormControl>
										<Textarea placeholder='Подробное описание' {...field} />
									</FormControl>
								</FormItem>
							)}
						/>
						<Button
							type='button'
							variant='outline'
							size='sm'
							onClick={improveDescription}
						>
							<Star color='orange' fill='yellow' /> Улучшить описание
						</Button>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Категории и единицы</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='category'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Категория</FormLabel>
										<Select
											onValueChange={value =>
												field.onChange(value ? Number(value) : undefined)
											}
											value={field.value?.toString()}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder='Выберите категорию' />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{CATEGORIES.map(cat => (
													<SelectItem
														key={cat.value}
														value={cat.value.toString()}
													>
														{cat.label}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='unit'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Единица измерения</FormLabel>
										<Select
											onValueChange={value =>
												field.onChange(value ? Number(value) : undefined)
											}
											value={field.value?.toString()}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder='Выберите единицу' />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{UNITS.map(unit => (
													<SelectItem
														key={unit.value}
														value={unit.value.toString()}
													>
														{unit.label}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									</FormItem>
								)}
							/>
						</div>

						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='manufacturer'
								render={({ field }) => (
									<FormItem>
										<FormLabel>ID производителя</FormLabel>
										<FormControl>
											<Input
												type='number'
												step='1'
												placeholder='0'
												{...field}
												onChange={e => field.onChange(e.target.valueAsNumber)}
												value={field.value ?? ''}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='global_category_id'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Глобальная категория ID</FormLabel>
										<FormControl>
											<Input
												type='number'
												step='1'
												placeholder='0'
												{...field}
												onChange={e => field.onChange(e.target.valueAsNumber)}
												value={field.value ?? ''}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
						</div>

						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='cashback_type'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Тип кэшбэка</FormLabel>
										<Select
											onValueChange={field.onChange}
											defaultValue={field.value}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder='Выберите тип кэшбэка' />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{CASHBACK_TYPES.map(type => (
													<SelectItem key={type.value} value={type.value}>
														{type.label}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='chatting_percent'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Процент кэшбэка</FormLabel>
										<FormControl>
											<Input
												type='number'
												step='0.1'
												placeholder='4'
												{...field}
												onChange={e => field.onChange(e.target.valueAsNumber)}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
						</div>

						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='cashback_value'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Значение кэшбэка</FormLabel>
										<FormControl>
											<Input
												type='number'
												step='0.01'
												placeholder='0'
												{...field}
												onChange={e => field.onChange(e.target.valueAsNumber)}
												value={field.value ?? ''}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
							<div></div>
						</div>
					</CardContent>
				</Card>

				{/* SEO */}
				<Card>
					<CardHeader>
						<CardTitle>SEO</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<FormField
							control={form.control}
							name='seo_title'
							render={({ field }) => (
								<FormItem>
									<FormLabel>SEO заголовок</FormLabel>
									<FormControl>
										<Input placeholder='Заголовок для поисковиков' {...field} />
									</FormControl>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='seo_description'
							render={({ field }) => (
								<FormItem>
									<FormLabel>SEO описание</FormLabel>
									<FormControl>
										<Textarea
											placeholder='Описание для поисковиков'
											{...field}
										/>
									</FormControl>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='seo_keywords'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Ключевые слова (через запятую)</FormLabel>
									<FormControl>
										<Input placeholder='смартфон, купить, цена' {...field} />
									</FormControl>
								</FormItem>
							)}
						/>
						<Button
							type='button'
							variant='outline'
							size='sm'
							onClick={generateSEO}
						>
							<Star color='orange' fill='yellow' /> Сгенерировать SEO из
							названия
						</Button>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Дополнительные параметры</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='external_id'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Внешний ID</FormLabel>
										<FormControl>
											<Input
												placeholder='Внешний идентификатор'
												{...field}
												value={field.value ?? ''}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='tags'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Теги (через запятую)</FormLabel>
										<FormControl>
											<Input
												placeholder='тег1, тег2, тег3'
												{...field}
												value={field.value ?? ''}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
						</div>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='production_time_min_from'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Мин. время производства</FormLabel>
										<FormControl>
											<Input
												type='number'
												step='1'
												placeholder='0'
												{...field}
												onChange={e => field.onChange(e.target.valueAsNumber)}
												value={field.value ?? ''}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='production_time_min_to'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Макс. время производства</FormLabel>
										<FormControl>
											<Input
												type='number'
												step='1'
												placeholder='0'
												{...field}
												onChange={e => field.onChange(e.target.valueAsNumber)}
												value={field.value ?? ''}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
						</div>
						<FormField
							control={form.control}
							name='video_link'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Ссылка на видео</FormLabel>
									<FormControl>
										<Input
											placeholder='https://youtube.com/...'
											{...field}
											value={field.value ?? ''}
										/>
									</FormControl>
								</FormItem>
							)}
						/>
					</CardContent>
				</Card>

				{/* Адрес и координаты */}
				<Card>
					<CardHeader>
						<CardTitle>Адрес и координаты</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<FormField
							control={form.control}
							name='address'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Адрес</FormLabel>
									<FormControl>
										<Input placeholder='ул. Ленина, д.1' {...field} />
									</FormControl>
								</FormItem>
							)}
						/>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<FormField
								control={form.control}
								name='latitude'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Широта</FormLabel>
										<FormControl>
											<Input
												type='number'
												step='any'
												placeholder='55.7711'
												{...field}
												onChange={e => field.onChange(e.target.valueAsNumber)}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='longitude'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Долгота</FormLabel>
										<FormControl>
											<Input
												type='number'
												step='any'
												placeholder='49.1021'
												{...field}
												onChange={e => field.onChange(e.target.valueAsNumber)}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
						</div>
					</CardContent>
				</Card>

				{/* Кнопки */}
				<div className='flex justify-end gap-2'>
					<Button type='button' variant='outline' onClick={() => close()}>
						Отмена
					</Button>
					<Button type='submit'>Создать</Button>
				</div>
			</form>
		</Form>
	)
}

export { ProductEditForm }
