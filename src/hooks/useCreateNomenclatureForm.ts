import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import z from 'zod'

import { INomenclatureBody } from '@/shared/types/nomenclatureBody.types'

import { nomenclatureService } from '@/sevices/nomenclature.service'

const formSchema = z.object({
	name: z.string().min(1, 'Заполните название'),
	type: z.string(),
	description_short: z.string(),
	description_long: z.string(),
	code: z.string(),
	unit: z.number(),
	category: z.number(),
	cashback_type: z.string(),
	seo_title: z.string(),
	seo_description: z.string(),
	seo_keywords: z.string(),
	global_category_id: z.number(),
	marketplace_price: z.number(),
	chatting_percent: z.number(),
	address: z.string(),
	latitude: z.number(),
	longitude: z.number()
})

type FormValues = z.infer<typeof formSchema>

export const useCreateNomenclatureForm = () => {
	const form = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			type: 'product',
			description_short: '',
			description_long: '',
			code: '',
			unit: 0,
			category: 0,
			cashback_type: 'lcard_cashback',
			seo_title: '',
			seo_description: '',
			seo_keywords: '',
			global_category_id: 0,
			marketplace_price: 0,
			chatting_percent: 0,
			address: '',
			latitude: 0,
			longitude: 0
		}
	})

	const {mutate, isPending} = useMutation({
		mutationKey: ['createNomenclature'],
		mutationFn: (data: INomenclatureBody) =>
			nomenclatureService.setNomenclature([data]),
		onSuccess() {
			form.reset()
			toast.success('Вы создали номенклатуру')
		},
		onError(error) {
			if (error.message) {
				toast.error(error.message)
				console.log(error)
			} else {
				toast.error('Ошибка при авторизации')
			}
		}
	})

  const onSubmit = (data: INomenclatureBody) => {
    mutate(data)
  }

  return {isPending, onSubmit, form, mutate}
}
