import { Context, requireAuth } from '../context'
import { authService } from '../../services/auth.service'

export interface SignUpInput {
  name: string
  email: string
  password: string
}

export interface SignInInput {
  email: string
  password: string
}

export interface UpdateUserInput {
  name?: string
}

export const userResolver = {
  Query: {
    me: async (_: unknown, __: unknown, context: Context) => {
      return context.user
    },
  },

  Mutation: {
    signUp: async (_: unknown, { input }: { input: SignUpInput }, context: Context) => {
      const { name, email, password } = input

      const existingUser = await context.prisma.user.findUnique({
        where: { email },
      })

      if (existingUser) {
        throw new Error('Este email já está em uso')
      }

      const hashedPassword = await authService.hashPassword(password)

      const user = await context.prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      })

      const token = authService.generateToken(user.id)

      return {
        token,
        user,
      }
    },

    signIn: async (_: unknown, { input }: { input: SignInInput }, context: Context) => {
      const { email, password } = input

      const user = await context.prisma.user.findUnique({
        where: { email },
      })

      if (!user) {
        throw new Error('Credenciais inválidas')
      }

      const validPassword = await authService.comparePassword(password, user.password)

      if (!validPassword) {
        throw new Error('Credenciais inválidas')
      }

      const token = authService.generateToken(user.id)

      return {
        token,
        user,
      }
    },

    updateUser: async (_: unknown, { input }: { input: UpdateUserInput }, context: Context) => {
      const user = requireAuth(context)

      return context.prisma.user.update({
        where: { id: user.id },
        data: {
          ...(input.name && { name: input.name }),
        },
      })
    },
  },
}
