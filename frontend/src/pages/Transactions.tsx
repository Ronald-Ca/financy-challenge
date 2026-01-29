import { useState, createElement } from 'react'
import { useQuery, useMutation } from '@apollo/client'
import { Plus, Search, SquarePen, Trash, ChevronLeft, ChevronRight, CircleArrowUp, CircleArrowDown } from 'lucide-react'
import { TRANSACTIONS_QUERY, CATEGORIES_QUERY } from '../graphql/queries'
import { DELETE_TRANSACTION_MUTATION } from '../graphql/mutations'
import { Button, Input, Select, Tag } from '../components/ui'
import { TransactionModal } from '../components/TransactionModal'
import { formatCurrency, formatDate, getIconByName, getCategoryColorStyles } from '../lib/utils'

interface Transaction {
  id: string
  title: string
  amount: number
  type: 'INCOME' | 'EXPENSE'
  date: string
  category: {
    id: string
    name: string
    icon: string
    color: string
  }
}

interface Category {
  id: string
  name: string
  icon: string
  color: string
}

const ITEMS_PER_PAGE = 10

export function Transactions() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [periodFilter, setPeriodFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const { data: transactionsData, loading } = useQuery(TRANSACTIONS_QUERY, {
    variables: {
      filters: {
        ...(typeFilter && { type: typeFilter }),
        ...(categoryFilter && { categoryId: categoryFilter }),
      },
    },
  })

  const { data: categoriesData } = useQuery(CATEGORIES_QUERY)

  const [deleteTransaction] = useMutation(DELETE_TRANSACTION_MUTATION, {
    refetchQueries: [{ query: TRANSACTIONS_QUERY }],
  })

  const transactions: Transaction[] = transactionsData?.transactions || []
  const categories: Category[] = categoriesData?.categories || []

  // Filter by search term
  const filteredTransactions = transactions.filter((t) =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta transação?')) {
      await deleteTransaction({ variables: { id } })
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTransaction(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-800" style={{ fontSize: '24px' }}>Transações</h1>
          <p className="text-gray-600" style={{ fontSize: '16px' }}>Gerencie todas as suas transações financeiras</p>
        </div>
        <Button
          variant="primary"
          onClick={() => setIsModalOpen(true)}
          className="font-medium"
          style={{ fontSize: '14px', height: '36px', borderRadius: '8px' }}
        >
          <Plus className="w-4 h-4" />
          Nova transação
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200" style={{ borderRadius: '12px', padding: '24px' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input
            label="Buscar"
            placeholder="Buscar por descrição"
            icon={<Search className="w-4 h-4" />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select
            label="Tipo"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="INCOME">Entrada</option>
            <option value="EXPENSE">Saída</option>
          </Select>
          <Select
            label="Categoria"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">Todas</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
          <Select
            label="Período"
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
          >
            <option value="">Todos os períodos</option>
            <option value="current-month">Novembro / 2025</option>
            <option value="last-month">Outubro / 2025</option>
            <option value="last-3-months">Últimos 3 meses</option>
            <option value="last-6-months">Últimos 6 meses</option>
            <option value="this-year">Este ano</option>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 overflow-hidden" style={{ borderRadius: '12px' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white border-b border-gray-200">
              <tr>
                <th className="text-left font-medium text-gray-500 uppercase tracking-wider" style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '24px', paddingRight: '24px', fontSize: '12px' }}>
                  Descrição
                </th>
                <th className="text-left font-medium text-gray-500 uppercase tracking-wider" style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '24px', paddingRight: '24px', fontSize: '12px' }}>
                  Data
                </th>
                <th className="text-left font-medium text-gray-500 uppercase tracking-wider" style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '24px', paddingRight: '24px', fontSize: '12px' }}>
                  Categoria
                </th>
                <th className="text-left font-medium text-gray-500 uppercase tracking-wider" style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '24px', paddingRight: '24px', fontSize: '12px' }}>
                  Tipo
                </th>
                <th className="text-left font-medium text-gray-500 uppercase tracking-wider" style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '24px', paddingRight: '24px', fontSize: '12px' }}>
                  Valor
                </th>
                <th className="text-right font-medium text-gray-500 uppercase tracking-wider" style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '24px', paddingRight: '24px', fontSize: '12px' }}>
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    Carregando...
                  </td>
                </tr>
              ) : paginatedTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    Nenhuma transação encontrada
                  </td>
                </tr>
              ) : (
                paginatedTransactions.map((transaction) => {
                  const IconComponent = getIconByName(transaction.category.icon)
                  const colorStyles = getCategoryColorStyles(transaction.category.color)

                  return (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 flex items-center justify-center"
                            style={{
                              backgroundColor: colorStyles.bg,
                              borderRadius: '8px',
                            }}
                          >
                            {createElement(IconComponent, {
                              className: 'w-5 h-5',
                              style: { color: colorStyles.icon },
                            })}
                          </div>
                          <span className="font-medium text-gray-800" style={{ fontSize: '16px' }}>
                            {transaction.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-gray-600 font-normal" style={{ fontSize: '14px' }}>
                          {formatDate(transaction.date)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className="font-medium py-0.5 rounded-full"
                          style={{
                            fontSize: '14px',
                            paddingLeft: '12px',
                            paddingRight: '12px',
                            backgroundColor: colorStyles.bg,
                            color: colorStyles.icon,
                          }}
                        >
                          {transaction.category.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {transaction.type === 'INCOME' ? (
                            <>
                              <CircleArrowUp className="text-category-green-base" style={{ width: '20px', height: '20px' }} />
                              <span className="font-medium text-category-green-dark" style={{ fontSize: '14px' }}>
                                Entrada
                              </span>
                            </>
                          ) : (
                            <>
                              <CircleArrowDown className="text-category-red-base" style={{ width: '20px', height: '20px' }} />
                              <span className="font-medium text-category-red-dark" style={{ fontSize: '14px' }}>
                                Saída
                              </span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-semibold text-gray-800" style={{ fontSize: '14px' }}>
                          {transaction.type === 'INCOME' ? '+' : '-'} {formatCurrency(transaction.amount)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleDelete(transaction.id)}
                            className="flex items-center justify-center text-danger hover:bg-red-50 border border-gray-300"
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                            }}
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleEdit(transaction)}
                            className="flex items-center justify-center text-gray-700 hover:text-gray-600 hover:bg-gray-100 border border-gray-300"
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                            }}
                          >
                            <SquarePen className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
            <span className="text-gray-700" style={{ fontSize: '14px' }}>
              {startIndex + 1} a {Math.min(startIndex + ITEMS_PER_PAGE, filteredTransactions.length)} | {filteredTransactions.length} resultados
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center justify-center text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-300 bg-white"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  padding: '8px',
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`flex items-center justify-center text-sm border ${
                    currentPage === page
                      ? 'bg-brand-base text-white border-brand-base'
                      : 'text-gray-600 hover:bg-gray-100 border-gray-300 bg-white'
                  }`}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    padding: '8px',
                  }}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center justify-center text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-300 bg-white"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  padding: '8px',
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        transaction={editingTransaction}
      />
    </div>
  )
}
