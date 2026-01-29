import { gql } from '@apollo/client'

export const ME_QUERY = gql`
  query Me {
    me {
      id
      name
      email
    }
  }
`

export const CATEGORIES_QUERY = gql`
  query Categories {
    categories {
      id
      name
      description
      icon
      color
      transactionsCount
    }
  }
`

export const CATEGORY_QUERY = gql`
  query Category($id: ID!) {
    category(id: $id) {
      id
      name
      description
      icon
      color
      transactionsCount
    }
  }
`

export const TRANSACTIONS_QUERY = gql`
  query Transactions($filters: TransactionFilters) {
    transactions(filters: $filters) {
      id
      title
      amount
      type
      date
      category {
        id
        name
        icon
        color
      }
    }
  }
`

export const TRANSACTION_QUERY = gql`
  query Transaction($id: ID!) {
    transaction(id: $id) {
      id
      title
      amount
      type
      date
      category {
        id
        name
        icon
        color
      }
    }
  }
`

export const BALANCE_QUERY = gql`
  query Balance {
    balance {
      income
      expense
      total
    }
  }
`
