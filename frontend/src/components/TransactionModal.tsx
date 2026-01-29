import { useEffect, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useForm } from 'react-hook-form'
import { Calendar, CircleArrowDown, CircleArrowUp } from 'lucide-react'
import { Modal, Input, Select, Button } from './ui'
import { CATEGORIES_QUERY, TRANSACTIONS_QUERY, BALANCE_QUERY } from '../graphql/queries'
import { CREATE_TRANSACTION_MUTATION, UPDATE_TRANSACTION_MUTATION } from '../graphql/mutations'

interface TransactionFormData {
  title: string
  amount: number
  type: 'INCOME' | 'EXPENSE'
  date: string
  categoryId: string
}

interface Transaction {
  id: string
  title: string
  amount: number
  type: 'INCOME' | 'EXPENSE'
  date: string
  category: {
    id: string
    name: string
    color: string
  }
}

interface TransactionModalProps {
  isOpen: boolean
  onClose: () => void
  transaction?: Transaction | null
}

export function TransactionModal({ isOpen, onClose, transaction }: TransactionModalProps) {
  const isEditing = !!transaction

  const { data: categoriesData } = useQuery(CATEGORIES_QUERY)
  const categories = categoriesData?.categories || []

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TransactionFormData>({
    defaultValues: {
      type: 'EXPENSE',
      amount: 0,
    },
  })

  const selectedType = watch('type')
  const amountValue = watch('amount')
  const categoryId = watch('categoryId')
  const [formattedAmount, setFormattedAmount] = useState('R$ 0,00')

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const parseCurrency = (value: string): number => {
    const cleaned = value.replace(/[^\d]/g, '')
    if (!cleaned) return 0
    return parseFloat((parseInt(cleaned, 10) / 100).toFixed(2))
  }

  useEffect(() => {
    if (amountValue !== undefined && amountValue !== null) {
      setFormattedAmount(formatCurrency(amountValue))
    }
  }, [amountValue])

  useEffect(() => {
    if (transaction) {
      reset({
        title: transaction.title,
        amount: transaction.amount,
        type: transaction.type,
        date: transaction.date.split('T')[0],
        categoryId: transaction.category.id,
      })
      setFormattedAmount(formatCurrency(transaction.amount))
    } else {
      reset({
        title: '',
        amount: 0,
        type: 'EXPENSE',
        date: new Date().toISOString().split('T')[0],
        categoryId: '',
      })
      setFormattedAmount('R$ 0,00')
    }
  }, [transaction, reset, isOpen])

  useEffect(() => {
    if (transaction) {
      reset({
        title: transaction.title,
        amount: transaction.amount,
        type: transaction.type,
        date: transaction.date.split('T')[0],
        categoryId: transaction.category.id,
      })
    } else {
      reset({
        title: '',
        amount: 0,
        type: 'EXPENSE',
        date: new Date().toISOString().split('T')[0],
        categoryId: '',
      })
    }
  }, [transaction, reset, isOpen])

  const [createTransaction, { loading: creating }] = useMutation(CREATE_TRANSACTION_MUTATION, {
    refetchQueries: [
      { query: TRANSACTIONS_QUERY },
      { query: BALANCE_QUERY },
      { query: CATEGORIES_QUERY },
    ],
  })

  const [updateTransaction, { loading: updating }] = useMutation(UPDATE_TRANSACTION_MUTATION, {
    refetchQueries: [
      { query: TRANSACTIONS_QUERY },
      { query: BALANCE_QUERY },
      { query: CATEGORIES_QUERY },
    ],
  })

  const onSubmit = async (data: TransactionFormData) => {
    try {
      const input = {
        ...data,
        amount: Number(data.amount) || 0,
      }
      if (isEditing) {
        await updateTransaction({
          variables: {
            id: transaction.id,
            input,
          },
        })
      } else {
        await createTransaction({
          variables: { input },
        })
      }
      onClose()
    } catch (err) {
      console.error('Transaction error:', err)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Editar transação' : 'Nova transação'}
      description="Registre sua despesa ou receita"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="flex gap-2 p-2 bg-gray-100 border border-gray-200 rounded-xl">
          <button
            type="button"
            onClick={() => setValue('type', 'EXPENSE')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 font-medium rounded-lg transition-colors ${
              selectedType === 'EXPENSE'
                ? 'bg-white text-gray-800 shadow-sm border-2 border-category-red-base'
                : 'text-gray-500 hover:text-gray-700 border-2 border-transparent'
            }`}
            style={{ fontSize: '16px' }}
          >
            <CircleArrowDown className={`shrink-0 ${selectedType === 'EXPENSE' ? 'text-category-red-base' : ''}`} style={{ width: '14px', height: '14px' }} />
            Despesa
          </button>
          <button
            type="button"
            onClick={() => setValue('type', 'INCOME')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 font-medium rounded-lg transition-colors ${
              selectedType === 'INCOME'
                ? 'bg-white text-gray-800 shadow-sm border-2 border-category-green-base'
                : 'text-gray-500 hover:text-gray-700 border-2 border-transparent'
            }`}
            style={{ fontSize: '16px' }}
          >
            <CircleArrowUp className={`shrink-0 ${selectedType === 'INCOME' ? 'text-category-green-base' : ''}`} style={{ width: '14px', height: '14px' }} />
            Receita
          </button>
        </div>

        <Input
          label="Descrição"
          placeholder="Ex. Almoço no restaurante"
          error={errors.title?.message}
          {...register('title')}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Data"
            type="date"
            icon={<Calendar className="w-4 h-4" />}
            error={errors.date?.message}
            {...register('date')}
          />

          <div className="flex flex-col gap-1">
            <label className={`font-medium ${errors.amount?.message ? 'text-danger' : 'text-gray-700'}`} style={{ fontSize: '14px' }}>
              Valor
            </label>
            <div className="relative">
              <input
                type="text"
                value={formattedAmount}
                onChange={(e) => {
                  const inputValue = e.target.value
                  const numericValue = parseCurrency(inputValue)
                  setValue('amount', numericValue, { shouldValidate: true })
                }}
                onFocus={(e) => {
                  e.target.select()
                }}
                className={`
                  w-full px-3 font-normal border bg-white text-gray-800
                  focus:ring-2 focus:ring-brand-base focus:border-brand-base
                  ${errors.amount?.message ? 'border-danger focus:ring-danger focus:border-danger' : 'border-gray-300'}
                `}
                style={{ height: '48px', borderRadius: '8px', fontSize: '16px' }}
              />
            </div>
            {errors.amount?.message && (
              <span className="text-xs text-danger">{errors.amount.message}</span>
            )}
          </div>
        </div>

        <Select
          label="Categoria"
          error={errors.categoryId?.message}
          className={!categoryId ? 'text-gray-400' : 'text-gray-700'}
          {...register('categoryId')}
        >
          <option value="">Selecione</option>
          {categories.map((category: { id: string; name: string }) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </Select>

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
