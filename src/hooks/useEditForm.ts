import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import z from 'zod'

import { useDialogsModalsStore } from '@/store/dialogsModals'

import { useNomenclaturs } from '@/hooks/useNomeclaturs'
import { useNomeclature } from '@/hooks/useNomenclature'

import { INomenclatureBody } from '@/shared/types/nomenclatureBody.types'

import { nomenclatureService } from '@/sevices/nomenclature.service'

const formSchema = z.object({
	name: z.string(),
	type: z.string(),
	description_short: z.string(),
	description_long: z.string(),
	code: z.string(),
	unit: z.number(),
	category: z.number(),
	manufacturer: z.number(),
	global_category_id: z.number(),
	chatting_percent: z.number(),
	cashback_type: z.string(),
	cashback_value: z.number(),
	external_id: z.string(),
	tags: z.string(),
	seo_title: z.string(),
	seo_description: z.string(),
	seo_keywords: z.string(),
	production_time_min_from: z.number(),
	production_time_min_to: z.number(),
	address: z.string(),
	latitude: z.number(),
	longitude: z.number(),
	video_link: z.string()
})

type FormValues = z.infer<typeof formSchema>

export const useEditForm = (id: string) => {
	const { data } = useNomeclature(id)

	const defaultFormValues: FormValues = {
		name: data?.name ?? '',
		type: data?.type ?? '',
		description_short: data?.description_short ?? '',
		description_long: data?.description_long ?? '',
		code: data?.code ?? '',
		unit: data?.unit ?? 0,
		category: data?.category ?? 0,
		manufacturer: data?.manufacturer ?? 0,
		global_category_id: data?.global_category_id ?? 0,
		chatting_percent: data?.chatting_percent ?? 0,
		cashback_type: data?.cashback_type ?? '',
		cashback_value: data?.cashback_value ?? 0,
		external_id: data?.external_id ?? '',
		tags: data?.tags?.join(', ') ?? '',
		seo_title: data?.seo_title ?? '',
		seo_description: data?.seo_description ?? '',
		seo_keywords: data?.seo_keywords?.join(', ') ?? '',
		production_time_min_from: data?.production_time_min_from ?? 0,
		production_time_min_to: data?.production_time_min_to ?? 0,
		address: data?.address ?? '',
		latitude: data?.latitude ?? 0,
		longitude: data?.longitude ?? 0,
		video_link: data?.video_link ?? ''
	}

	const form = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: defaultFormValues
	})

	const close = useDialogsModalsStore(state => state.close)

	const { refetch: refetchNomenclaturs } = useNomenclaturs()

	const { mutate, isPending } = useMutation({
		mutationKey: ['edit-nomenclature'],
		mutationFn: ({ id, data }: { id: string; data: INomenclatureBody }) =>
			nomenclatureService.editNomenclature(id, data),
		onSuccess() {
			form.reset()
			toast.success('Вы изменили номенклатуру')
		},
		onError(error) {
			if (error.message) {
				toast.error(error.message)
				console.log(error)
			} else {
				toast.error('Ошибка')
			}
		}
	})

	const onSubmit = (data: INomenclatureBody) => {
		mutate({
			id,
			data: data
		})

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
