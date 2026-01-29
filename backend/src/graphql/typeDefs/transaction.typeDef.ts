export const transactionTypeDef = `#graphql
  enum TransactionType {
    INCOME
    EXPENSE
  }

  type Transaction {
    id: ID!
    title: String!
    amount: Float!
    type: TransactionType!
    date: String!
    category: Category!
    createdAt: String!
    updatedAt: String!
  }

  type Balance {
    income: Float!
    expense: Float!
    total: Float!
  }

  input TransactionFilters {
    type: TransactionType
    categoryId: ID
    startDate: String
    endDate: String
  }

  input CreateTransactionInput {
    title: String!
    amount: Float!
    type: TransactionType!
    date: String!
    categoryId: ID!
  }

  input UpdateTransactionInput {
    title: String
    amount: Float
    type: TransactionType
    date: String
    categoryId: ID
  }

  extend type Query {
    transactions(filters: TransactionFilters): [Transaction!]!
    transaction(id: ID!): Transaction
    balance: Balance!
  }

  extend type Mutation {
    createTransaction(input: CreateTransactionInput!): Transaction!
    updateTransaction(id: ID!, input: UpdateTransactionInput!): Transaction!
    deleteTransaction(id: ID!): Boolean!
  }
`
