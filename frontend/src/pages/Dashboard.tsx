import { useState, createElement } from 'react'
import { useQuery } from '@apollo/client'
import { Link } from 'react-router-dom'
import {
  Plus,
  Wallet,
  ChevronRight,
  CircleArrowUp,
  CircleArrowDown,
} from 'lucide-react'
import { BALANCE_QUERY, TRANSACTIONS_QUERY, CATEGORIES_QUERY } from '../graphql/queries'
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
  transactionsCount: number
}

export function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { data: balanceData, loading: balanceLoading } = useQuery(BALANCE_QUERY)
  const { data: transactionsData, loading: transactionsLoading } = useQuery(TRANSACTIONS_QUERY)
  const { data: categoriesData, loading: categoriesLoading } = useQuery(CATEGORIES_QUERY)

  const balance = balanceData?.balance
  const transactions: Transaction[] = transactionsData?.transactions?.slice(0, 5) || []
  const categories: Category[] = categoriesData?.categories?.slice(0, 5) || []

  const getCategoryTotal = (categoryId: string) => {
    const categoryTransactions = transactionsData?.transactions?.filter(
      (t: Transaction) => t.category.id === categoryId
    ) || []
    return categoryTransactions.reduce((sum: number, t: Transaction) => {
      return t.type === 'EXPENSE' ? sum + t.amount : sum
    }, 0)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white" style={{ borderRadius: '12px', padding: '24px', border: '1px solid #E5E7EB' }}>
          <div className="flex items-center gap-2 mb-3">
            <Wallet className="text-category-purple-base" style={{ width: '20px', height: '20px' }} />
            <span className="font-medium text-gray-500 uppercase tracking-wide" style={{ fontSize: '12px' }}>
              Saldo total
            </span>
          </div>
          <p className="font-bold text-gray-800" style={{ fontSize: '28px' }}>
            {balanceLoading ? '...' : formatCurrency(balance?.total || 0)}
          </p>
        </div>

        <div className="bg-white" style={{ borderRadius: '12px', padding: '24px', border: '1px solid #E5E7EB' }}>
          <div className="flex items-center gap-2 mb-3">
            <CircleArrowUp className="text-brand-base" style={{ width: '20px', height: '20px' }} />
            <span className="font-medium text-gray-500 uppercase tracking-wide" style={{ fontSize: '12px' }}>
              Receitas do mês
            </span>
          </div>
          <p className="font-bold text-gray-800" style={{ fontSize: '28px' }}>
            {balanceLoading ? '...' : formatCurrency(balance?.income || 0)}
          </p>
        </div>

        <div className="bg-white" style={{ borderRadius: '12px', padding: '24px', border: '1px solid #E5E7EB' }}>
          <div className="flex items-center gap-2 mb-3">
            <CircleArrowDown className="text-category-red-base" style={{ width: '20px', height: '20px' }} />
            <span className="font-medium text-gray-500 uppercase tracking-wide" style={{ fontSize: '12px' }}>
              Despesas do mês
            </span>
          </div>
          <p className="font-bold text-gray-800" style={{ fontSize: '28px' }}>
            {balanceLoading ? '...' : formatCurrency(balance?.expense || 0)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200">
          <div className="flex items-center justify-between border-b border-gray-200" style={{ paddingTop: '22px', paddingBottom: '22px', paddingLeft: '24px', paddingRight: '24px' }}>
            <h2 className="font-medium text-gray-500 uppercase tracking-wide" style={{ fontSize: '12px' }}>
              Transações recentes
            </h2>
            <Link
              to="/transacoes"
              className="flex items-center gap-1 font-medium text-brand-base hover:underline"
              style={{ fontSize: '14px' }}
            >
              Ver todas
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-gray-200">
            {transactionsLoading ? (
              <div className="p-6 text-center text-gray-500">Carregando...</div>
            ) : transactions.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                Nenhuma transação encontrada
              </div>
            ) : (
              transactions.map((transaction) => {
                const IconComponent = getIconByName(transaction.category.icon)
                const colorStyles = getCategoryColorStyles(transaction.category.color)

                return (
                  <div
                    key={transaction.id}
                    className="flex items-center gap-4 hover:bg-gray-50 transition-colors"
                    style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '24px', paddingRight: '24px' }}
                  >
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

                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 truncate" style={{ fontSize: '16px' }}>{transaction.title}</p>
                      <p className="text-gray-600 truncate" style={{ fontSize: '14px' }}>{formatDate(transaction.date)}</p>
                    </div>

                    <div className="flex items-center gap-4">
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

                      <div className="flex items-center gap-1 min-w-[120px] justify-end">
                        <span className="font-semibold text-gray-800" style={{ fontSize: '14px' }}>
                          {transaction.type === 'INCOME' ? '+' : '-'} {formatCurrency(transaction.amount)}
                        </span>
                        {transaction.type === 'INCOME' ? (
                          <CircleArrowUp className="text-category-green-base w-4 h-4" />
                        ) : (
                          <CircleArrowDown className="text-category-red-base w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          <div className="px-6 py-4 border-t border-gray-200">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-2 w-full font-medium text-brand-base hover:text-brand-dark transition-colors"
              style={{ fontSize: '14px' }}
            >
              <Plus className="w-4 h-4" />
              Nova transação
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 self-start">
          <div
            className="flex items-center justify-between border-b border-gray-200"
            style={{ padding: '24px' }}
          >
            <h2 className="font-medium text-gray-500 uppercase tracking-wide" style={{ fontSize: '12px' }}>
              Categorias
            </h2>
            <Link
              to="/categorias"
              className="flex items-center gap-1 font-medium text-brand-base hover:underline"
              style={{ fontSize: '14px' }}
            >
              Gerenciar
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-5" style={{ padding: '24px' }}>
            {categoriesLoading ? (
              <div className="text-center text-gray-500">Carregando...</div>
            ) : categories.length === 0 ? (
              <div className="text-center text-gray-500">
                Nenhuma categoria encontrada
              </div>
            ) : (
              categories.map((category) => {
                const colorStyles = getCategoryColorStyles(category.color)

                return (
                  <div
                    key={category.id}
                    className="grid grid-cols-[1fr_80px_100px] gap-4 items-center"
                  >
                    <span
                      className="font-medium py-0.5 px-2 rounded-full shrink-0 min-w-0 w-fit"
                      style={{
                        fontSize: '14px',
                        backgroundColor: colorStyles.bg,
                        color: colorStyles.icon,
                      }}
                    >
                      {category.name}
                    </span>
                    <span
                      className="text-gray-600 shrink-0"
                      style={{ fontSize: '14px' }}
                    >
                      {category.transactionsCount} {category.transactionsCount === 1 ? 'item' : 'itens'}
                    </span>
                    <span
                      className="font-semibold text-gray-800 shrink-0 text-right tabular-nums"
                      style={{ fontSize: '14px' }}
                    >
                      {formatCurrency(getCategoryTotal(category.id))}
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
