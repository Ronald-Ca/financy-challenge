export const categoryTypeDef = `#graphql
  type Category {
    id: ID!
    name: String!
    description: String
    icon: String!
    color: String!
    createdAt: String!
    updatedAt: String!
    transactionsCount: Int!
  }

  input CreateCategoryInput {
    name: String!
    description: String
    icon: String!
    color: String!
  }

  input UpdateCategoryInput {
    name: String
    description: String
    icon: String
    color: String
  }

  extend type Query {
    categories: [Category!]!
    category(id: ID!): Category
  }

  extend type Mutation {
    createCategory(input: CreateCategoryInput!): Category!
    updateCategory(id: ID!, input: UpdateCategoryInput!): Category!
    deleteCategory(id: ID!): Boolean!
  }
`
