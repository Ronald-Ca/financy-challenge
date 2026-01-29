import { Context, requireAuth } from '../context'

export interface CreateCategoryInput {
  name: string
  description?: string
  icon: string
  color: string
}

export interface UpdateCategoryInput {
  name?: string
  description?: string
  icon?: string
  color?: string
}

export const categoryResolver = {
  Query: {
    categories: async (_: unknown, __: unknown, context: Context) => {
      const user = requireAuth(context)

      return context.prisma.category.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
      })
    },

    category: async (_: unknown, { id }: { id: string }, context: Context) => {
      const user = requireAuth(context)

      const category = await context.prisma.category.findFirst({
        where: { id, userId: user.id },
      })

      if (!category) {
        throw new Error('Categoria não encontrada')
      }

      return category
    },
  },

  Mutation: {
    createCategory: async (_: unknown, { input }: { input: CreateCategoryInput }, context: Context) => {
      const user = requireAuth(context)

      return context.prisma.category.create({
        data: {
          name: input.name,
          description: input.description,
          icon: input.icon,
          color: input.color,
          userId: user.id,
        },
      })
    },

    updateCategory: async (
      _: unknown,
      { id, input }: { id: string; input: UpdateCategoryInput },
      context: Context
    ) => {
      const user = requireAuth(context)

      const category = await context.prisma.category.findFirst({
        where: { id, userId: user.id },
      })

      if (!category) {
        throw new Error('Categoria não encontrada')
      }

      return context.prisma.category.update({
        where: { id },
        data: {
          ...(input.name && { name: input.name }),
          ...(input.description !== undefined && { description: input.description }),
          ...(input.icon && { icon: input.icon }),
          ...(input.color && { color: input.color }),
        },
      })
    },

    deleteCategory: async (_: unknown, { id }: { id: string }, context: Context) => {
      const user = requireAuth(context)

      const category = await context.prisma.category.findFirst({
        where: { id, userId: user.id },
      })

      if (!category) {
        throw new Error('Categoria não encontrada')
      }

      await context.prisma.category.delete({
        where: { id },
      })

      return true
    },
  },

  Category: {
    transactionsCount: async (parent: { id: string }, _: unknown, context: Context) => {
      return context.prisma.transaction.count({
        where: { categoryId: parent.id },
      })
    },
  },
}
