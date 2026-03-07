import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import z from 'zod'

import { useDialogsModalsStore } from '@/store/dialogsModals'

import { useNomenclaturs } from '@/hooks/useNomeclaturs'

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

const cleanPayload = (data: INomenclatureBody): INomenclatureBody => {
	const payload: INomenclatureBody = {
		name: data.name
	}

	const keys = Object.keys(data) as (keyof INomenclatureBody)[]

	for (const key of keys) {
		if (key === 'name') {
			continue
		}

		const value = data[key]

		if (value === '' || value === 0 || value === null || value === undefined) {
			continue
		}

		// Using type assertion to handle dynamic key assignment
		;(payload as unknown as Record<string, unknown>)[key] = value
	}

	return payload
}

export const useCreateNomenclatureForm = () => {
	const form = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			type: '',
			description_short: '',
			description_long: '',
			code: '',
			unit: 0,
			category: 0,
			cashback_type: '',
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

	const close = useDialogsModalsStore(state => state.close)

	const { refetch: refetchNomenclaturs } = useNomenclaturs()

	const { mutate, isPending } = useMutation({
		mutationKey: ['createNomenclature'],
		mutationFn: (data: INomenclatureBody) =>
			nomenclatureService.setNomenclature([cleanPayload(data)]),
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

	const onSubmit = (data: FormValues) => {
		const cleanData = cleanPayload(data)
		mutate(cleanData)

		setTimeout(() => {
			refetchNomenclaturs()
		}, 1000)
		close()
	}

	const generateSEO = () => {
		const name = form.getValues('name')
		if (!name) {
			toast.error('Сначала введите название товара')
			return
		}
		form.setValue('seo_title', `Купить ${name} недорого`)
		form.setValue(
			'seo_description',
			`Лучшие цены на ${name} в нашем магазине. Быстрая доставка.`
		)
		form.setValue('seo_keywords', `${name}, купить, цена`)
		toast.success('SEO сгенерировано (тест)')
	}

	const improveDescription = () => {
		const desc = form.getValues('description_long')
		if (!desc) {
			toast.error('Сначала введите длинное описание')
			return
		}
		const improved =
			desc.charAt(0).toUpperCase() +
			desc.slice(1) +
			(desc.endsWith('.') ? '' : '.')
		form.setValue('description_long', improved)
		toast.success('Описание улучшено (тест)')
	}

	return { isPending, onSubmit, form, mutate, generateSEO, improveDescription }
}
