import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { useEffect } from 'react'

import { Button } from '@/components/ui/button'

import { useNomenclaturs } from '@/hooks/useNomeclaturs'

interface IDeleteRowsButtonProps {
	ids?: string[]
	resetFn: () => void
}

const DeleteRowsButton = (props: IDeleteRowsButtonProps) => {
	const { ids, resetFn } = props

	const { deleteNomen, isDeleteNomenPending } = useNomenclaturs()

	if (ids?.length !== 0 && ids) {
		return (
			<Button
				variant={'destructive'}
				onClick={() => {
					deleteNomen(ids)
          resetFn()
				}}
				disabled={isDeleteNomenPending}
				asChild
			>
				<motion.button
					initial={{
						opacity: 0
					}}
					animate={{
						opacity: 1,
						x: 0
					}}
					exit={{
						opacity: 1
					}}
					transition={{
						duration: 0.5
					}}
				>
					<Trash2 />
				</motion.button>
			</Button>
		)
	} else {
		return null
	}
}

export { DeleteRowsButton }
