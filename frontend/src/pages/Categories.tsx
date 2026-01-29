import { useState, createElement } from 'react'
import { useQuery, useMutation } from '@apollo/client'
import { Plus, SquarePen, Trash, Tags, ArrowUpDown, Star } from 'lucide-react'
import { CATEGORIES_QUERY, TRANSACTIONS_QUERY } from '../graphql/queries'
import { DELETE_CATEGORY_MUTATION } from '../graphql/mutations'
import { Button } from '../components/ui'
import { CategoryModal } from '../components/CategoryModal'
import { getIconByName, getCategoryColorStyles, getCategoryColor, getCategoryDescription } from '../lib/utils'

interface Category {
  id: string
  name: string
  description?: string
  icon: string
  color: string
  transactionsCount: number
}

export function Categories() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)

  const { data: categoriesData, loading } = useQuery(CATEGORIES_QUERY)
  const { data: transactionsData } = useQuery(TRANSACTIONS_QUERY)

  const [deleteCategory] = useMutation(DELETE_CATEGORY_MUTATION, {
    refetchQueries: [{ query: CATEGORIES_QUERY }],
  })

  const categories: Category[] = categoriesData?.categories || []

  // Stats
  const totalCategories = categories.length
  const totalTransactions = transactionsData?.transactions?.length || 0
  const mostUsedCategory = categories.reduce((prev, current) =>
    (prev?.transactionsCount || 0) > current.transactionsCount ? prev : current
  , categories[0])

  const getMostUsedCategoryColorStyle = () => {
    if (!mostUsedCategory) return { color: '#374151' }
    return { color: mostUsedCategory.color }
  }

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta categoria? Todas as transações associadas serão excluídas.')) {
      await deleteCategory({ variables: { id } })
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingCategory(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-800" style={{ fontSize: '24px' }}>Categorias</h1>
          <p className="text-gray-600" style={{ fontSize: '16px' }}>Organize suas transações por categorias</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Nova categoria
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200" style={{ borderRadius: '12px', padding: '24px' }}>
          <div className="flex items-start gap-3">
            <Tags className="text-gray-700 flex-shrink-0" style={{ width: '24px', height: '24px', marginTop: '2px' }} />
            <div>
              <p className="font-bold text-gray-800 leading-none" style={{ fontSize: '28px' }}>{totalCategories}</p>
              <p className="text-gray-500 uppercase mt-1" style={{ fontSize: '12px' }}>total de categorias</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-gray-200" style={{ borderRadius: '12px', padding: '24px' }}>
          <div className="flex items-start gap-3">
            <ArrowUpDown className="text-category-purple-base flex-shrink-0" style={{ width: '24px', height: '24px', marginTop: '2px' }} />
            <div>
              <p className="font-bold text-gray-800 leading-none" style={{ fontSize: '28px' }}>{totalTransactions}</p>
              <p className="text-gray-500 uppercase mt-1" style={{ fontSize: '12px' }}>total de transações</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-gray-200" style={{ borderRadius: '12px', padding: '24px' }}>
          <div className="flex items-start gap-3">
            {createElement(
              mostUsedCategory ? getIconByName(mostUsedCategory.icon) : Star,
              {
                className: 'flex-shrink-0',
                style: { width: '24px', height: '24px', marginTop: '2px', ...getMostUsedCategoryColorStyle() }
              }
            )}
            <div>
              <p className="font-bold text-gray-800 leading-none truncate" style={{ fontSize: '28px' }}>
                {mostUsedCategory?.name || '-'}
              </p>
              <p className="text-gray-500 uppercase mt-1" style={{ fontSize: '12px' }}>categoria mais utilizada</p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            Carregando...
          </div>
        ) : categories.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            Nenhuma categoria encontrada. Crie sua primeira categoria!
          </div>
        ) : (
          categories.map((category) => {
            const IconComponent = getIconByName(category.icon)
            const colorStyles = getCategoryColorStyles(category.color)
            const description = category.description || getCategoryDescription(category.name)

            return (
              <div
                key={category.id}
                className="bg-white border border-gray-200 hover:shadow-md transition-shadow flex flex-col"
                style={{ borderRadius: '12px', padding: '24px' }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center"
                    style={{
                      backgroundColor: colorStyles.bg,
                      borderRadius: '8px',
                    }}
                  >
                    <IconComponent
                      className="w-5 h-5"
                      style={{ color: colorStyles.icon }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDelete(category.id)}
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
                      onClick={() => handleEdit(category)}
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
                </div>
                <h3 className="font-semibold text-gray-800 mb-1" style={{ fontSize: '16px' }}>{category.name}</h3>
                {description && (
                  <p className="text-gray-500 mb-3" style={{ fontSize: '14px' }}>{description}</p>
                )}
                <div className="flex items-center justify-between mt-auto">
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
                    {category.name}
                  </span>
                  <span className="text-gray-600" style={{ fontSize: '14px' }}>
                    {category.transactionsCount} {category.transactionsCount === 1 ? 'item' : 'itens'}
                  </span>
                </div>
              </div>
            )
          })
        )}
      </div>

      <CategoryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        category={editingCategory}
      />
    </div>
  )
}
