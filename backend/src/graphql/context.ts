import { PrismaClient, User } from '@prisma/client'
import { prisma } from '../lib/prisma'
import { authService } from '../services/auth.service'

export interface Context {
  prisma: PrismaClient
  user: User | null
}

export async function createContext({ req }: { req: { headers: { authorization?: string } } }): Promise<Context> {
  const authHeader = req.headers.authorization || ''
  const token = authHeader.replace('Bearer ', '')

  let user: User | null = null

  if (token) {
    const payload = authService.verifyToken(token)
    if (payload) {
      user = await prisma.user.findUnique({
        where: { id: payload.userId },
      })
    }
  }

  return {
    prisma,
    user,
  }
}

export function requireAuth(context: Context): User {
  if (!context.user) {
    throw new Error('Você precisa estar autenticado para realizar esta ação')
  }
  return context.user
}
