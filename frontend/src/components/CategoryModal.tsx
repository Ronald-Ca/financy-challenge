import { useEffect } from 'react'
import { useMutation } from '@apollo/client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  BriefcaseBusiness,
  CarFront,
  HeartPulse,
  PiggyBank,
  ShoppingCart,
  Ticket,
  ToolCase,
  Utensils,
  PawPrint,
  Home,
  Gift,
  Dumbbell,
  BookOpen,
  BaggageClaim,
  Mailbox,
  ReceiptText,
} from 'lucide-react'
import { Modal, Input, Button } from './ui'
import { CATEGORIES_QUERY } from '../graphql/queries'
import { CREATE_CATEGORY_MUTATION, UPDATE_CATEGORY_MUTATION } from '../graphql/mutations'

const categorySchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  description: z.string().optional(),
  icon: z.string().min(1, 'Ícone é obrigatório'),
  color: z.string().min(1, 'Cor é obrigatória'),
})

type CategoryFormData = z.infer<typeof categorySchema>

interface Category {
  id: string
  name: string
  description?: string
  icon: string
  color: string
  transactionsCount: number
}

interface CategoryModalProps {
  isOpen: boolean
  onClose: () => void
  category?: Category | null
}

const colorOptions = [
  { name: 'Azul', value: '#2563EB' },
  { name: 'Roxo', value: '#9333EA' },
  { name: 'Rosa', value: '#DB2777' },
  { name: 'Vermelho', value: '#DC2626' },
  { name: 'Laranja', value: '#EA580C' },
  { name: 'Amarelo', value: '#CA8A04' },
  { name: 'Verde', value: '#16A34A' },
  { name: 'Verde Escuro', value: '#1F6F43' },
]

const iconOptions = [
  { name: 'BriefcaseBusiness', component: BriefcaseBusiness },
  { name: 'CarFront', component: CarFront },
  { name: 'HeartPulse', component: HeartPulse },
  { name: 'PiggyBank', component: PiggyBank },
  { name: 'ShoppingCart', component: ShoppingCart },
  { name: 'Ticket', component: Ticket },
  { name: 'ToolCase', component: ToolCase },
  { name: 'Utensils', component: Utensils },
  { name: 'PawPrint', component: PawPrint },
  { name: 'Home', component: Home },
  { name: 'Gift', component: Gift },
  { name: 'Dumbbell', component: Dumbbell },
  { name: 'BookOpen', component: BookOpen },
  { name: 'BaggageClaim', component: BaggageClaim },
  { name: 'Mailbox', component: Mailbox },
  { name: 'ReceiptText', component: ReceiptText },
]

export function CategoryModal({ isOpen, onClose, category }: CategoryModalProps) {
  const isEditing = !!category

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      color: colorOptions[0].value,
      icon: iconOptions[0].name,
    },
  })

  const selectedColor = watch('color')
  const selectedIcon = watch('icon')

  useEffect(() => {
    if (category) {
      reset({
        name: category.name,
        description: category.description || '',
        icon: category.icon || iconOptions[0].name,
        color: category.color,
      })
    } else {
      reset({
        name: '',
        description: '',
        icon: iconOptions[0].name,
        color: colorOptions[0].value,
      })
    }
  }, [category, reset, isOpen])

  const [createCategory, { loading: creating }] = useMutation(CREATE_CATEGORY_MUTATION, {
    refetchQueries: [{ query: CATEGORIES_QUERY }],
  })

  const [updateCategory, { loading: updating }] = useMutation(UPDATE_CATEGORY_MUTATION, {
    refetchQueries: [{ query: CATEGORIES_QUERY }],
  })

  const onSubmit = async (data: CategoryFormData) => {
    try {
      if (isEditing) {
        await updateCategory({
          variables: {
            id: category.id,
            input: data,
          },
        })
      } else {
        await createCategory({
          variables: { input: data },
        })
      }
      onClose()
    } catch (err) {
      console.error('Category error:', err)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Editar categoria' : 'Nova categoria'}
      description="Organize suas transações com categorias"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Título"
          placeholder="Ex. Alimentação"
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="Descrição"
          placeholder="Ex. Restaurantes, delivery e refeições"
          helper="Opcional"
          error={errors.description?.message}
          {...register('description')}
        />

        <div className="space-y-2">
          <label className="font-medium text-gray-700" style={{ fontSize: '14px' }}>Ícone</label>
          <div className="grid grid-cols-8 gap-2">
            {iconOptions.map((icon) => {
              const IconComponent = icon.component
              const isSelected = selectedIcon === icon.name
              return (
                <button
                  key={icon.name}
                  type="button"
                  onClick={() => setValue('icon', icon.name)}
                  className={`flex items-center justify-center border transition-all ${
                    isSelected
                      ? 'border-brand-base'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '8px',
                  }}
                >
                  <IconComponent
                    className="text-gray-500"
                    style={{ width: '20px', height: '20px' }}
                  />
                </button>
              )
            })}
          </div>
          <input type="hidden" {...register('icon')} />
          {errors.icon && (
            <span className="text-xs text-danger">{errors.icon.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <label className="font-medium text-gray-700" style={{ fontSize: '14px' }}>Cor</label>
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((color) => (
              <button
                key={color.value}
                type="button"
                onClick={() => setValue('color', color.value)}
                className="flex-1 border transition-all hover:border-gray-400"
                style={{
                  borderRadius: '8px',
                  padding: '4px',
                  height: '20px',
                  minWidth: '40px',
                  borderColor: selectedColor === color.value ? '#1F6F43' : '#D1D5DB',
                  borderWidth: '1px',
                }}
                title={color.name}
              >
                <div
                  className="w-full h-full rounded"
                  style={{ backgroundColor: color.value, borderRadius: '4px' }}
                />
              </button>
            ))}
          </div>
          <input type="hidden" {...register('color')} />
          {errors.color && (
            <span className="text-xs text-danger">{errors.color.message}</span>
          )}
        </div>

        <Button
          type="submit"
          className="w-full"
          isLoading={creating || updating}
          style={{ height: '48px', borderRadius: '8px', fontSize: '16px' }}
        >
          Salvar
        </Button>
      </form>
    </Modal>
  )
}
