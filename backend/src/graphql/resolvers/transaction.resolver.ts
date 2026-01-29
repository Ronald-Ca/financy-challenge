import { Context, requireAuth } from '../context'

type TransactionType = 'INCOME' | 'EXPENSE'

export interface TransactionFilters {
  type?: TransactionType
  categoryId?: string
  startDate?: string
  endDate?: string
}

export interface CreateTransactionInput {
  title: string
  amount: number
  type: TransactionType
  date: string
  categoryId: string
}

export interface UpdateTransactionInput {
  title?: string
  amount?: number
  type?: TransactionType
  date?: string
  categoryId?: string
}

export const transactionResolver = {
  Query: {
    transactions: async (_: unknown, { filters }: { filters?: TransactionFilters }, context: Context) => {
      const user = requireAuth(context)

      const where: Record<string, unknown> = { userId: user.id }

      if (filters) {
        if (filters.type) {
          where.type = filters.type
        }
        if (filters.categoryId) {
          where.categoryId = filters.categoryId
        }
        if (filters.startDate || filters.endDate) {
          where.date = {}
          if (filters.startDate) {
            (where.date as Record<string, Date>).gte = new Date(filters.startDate)
          }
          if (filters.endDate) {
            (where.date as Record<string, Date>).lte = new Date(filters.endDate)
          }
        }
      }

      return context.prisma.transaction.findMany({
        where,
        include: { category: true },
        orderBy: { date: 'desc' },
      })
    },

    transaction: async (_: unknown, { id }: { id: string }, context: Context) => {
      const user = requireAuth(context)

      const transaction = await context.prisma.transaction.findFirst({
        where: { id, userId: user.id },
        include: { category: true },
      })

      if (!transaction) {
        throw new Error('Transação não encontrada')
      }

      return transaction
    },

    balance: async (_: unknown, __: unknown, context: Context) => {
      const user = requireAuth(context)

      const transactions = await context.prisma.transaction.findMany({
        where: { userId: user.id },
        select: { amount: true, type: true },
      })

      const income = transactions
        .filter((t) => t.type === 'INCOME')
        .reduce((sum, t) => sum + t.amount, 0)

      const expense = transactions
        .filter((t) => t.type === 'EXPENSE')
        .reduce((sum, t) => sum + t.amount, 0)

      return {
        income,
        expense,
        total: income - expense,
      }
    },
  },

  Mutation: {
    createTransaction: async (
      _: unknown,
      { input }: { input: CreateTransactionInput },
      context: Context
    ) => {
      const user = requireAuth(context)

      const category = await context.prisma.category.findFirst({
        where: { id: input.categoryId, userId: user.id },
      })

      if (!category) {
        throw new Error('Categoria não encontrada')
      }

      return context.prisma.transaction.create({
        data: {
          title: input.title,
          amount: input.amount,
          type: input.type,
          date: new Date(input.date),
          categoryId: input.categoryId,
          userId: user.id,
        },
        include: { category: true },
      })
    },

    updateTransaction: async (
      _: unknown,
      { id, input }: { id: string; input: UpdateTransactionInput },
      context: Context
    ) => {
      const user = requireAuth(context)

      const transaction = await context.prisma.transaction.findFirst({
        where: { id, userId: user.id },
      })

      if (!transaction) {
        throw new Error('Transação não encontrada')
      }

      if (input.categoryId) {
        const category = await context.prisma.category.findFirst({
          where: { id: input.categoryId, userId: user.id },
        })

        if (!category) {
          throw new Error('Categoria não encontrada')
        }
      }

      return context.prisma.transaction.update({
        where: { id },
        data: {
          ...(input.title && { title: input.title }),
          ...(input.amount !== undefined && { amount: input.amount }),
          ...(input.type && { type: input.type }),
          ...(input.date && { date: new Date(input.date) }),
          ...(input.categoryId && { categoryId: input.categoryId }),
        },
        include: { category: true },
      })
    },

    deleteTransaction: async (_: unknown, { id }: { id: string }, context: Context) => {
      const user = requireAuth(context)

      const transaction = await context.prisma.transaction.findFirst({
        where: { id, userId: user.id },
      })

      if (!transaction) {
        throw new Error('Transação não encontrada')
      }

      await context.prisma.transaction.delete({
        where: { id },
      })

      return true
    },
  },
}
