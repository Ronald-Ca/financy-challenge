import { userResolver } from './user.resolver'
import { categoryResolver } from './category.resolver'
import { transactionResolver } from './transaction.resolver'

export const resolvers = {
  Query: {
    ...userResolver.Query,
    ...categoryResolver.Query,
    ...transactionResolver.Query,
  },
  Mutation: {
    ...userResolver.Mutation,
    ...categoryResolver.Mutation,
    ...transactionResolver.Mutation,
  },
  Category: categoryResolver.Category,
}
