import type { ReactNode } from 'react'
import { createContext, useContext, useState, useEffect } from 'react'
import { ME_QUERY } from '../graphql/queries'
import { apolloClient } from '../lib/apollo'

interface User {
  id: string
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  signIn: (token: string, user: User) => void
  signOut: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('financy_token')
    if (!token) {
      setIsLoading(false)
      return
    }
    apolloClient
      .query({ query: ME_QUERY })
      .then(({ data }) => {
        if (data?.me) setUser(data.me)
      })
      .catch(() => {
        localStorage.removeItem('financy_token')
        setUser(null)
      })
      .finally(() => setIsLoading(false))
  }, [])

  const signIn = (token: string, user: User) => {
    localStorage.setItem('financy_token', token)
    setUser(user)
  }

  const signOut = () => {
    localStorage.removeItem('financy_token')
    setUser(null)
    apolloClient.resetStore()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
