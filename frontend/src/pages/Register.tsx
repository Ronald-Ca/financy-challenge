import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useMutation } from '@apollo/client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { User, Mail, Lock, Eye, EyeClosed, LogIn } from 'lucide-react'
import { SIGN_UP_MUTATION } from '../graphql/mutations'
import { useAuth } from '../contexts/AuthContext'
import { Input, Button } from '../components/ui'
import { Logo } from '../components/Logo'

const registerSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  email: z.string().email('E-mail inválido'),
  password: z.string().min(8, 'A senha deve ter no mínimo 8 caracteres'),
})

type RegisterFormData = z.infer<typeof registerSchema>

export function Register() {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const [signUpMutation, { loading, error }] = useMutation(SIGN_UP_MUTATION)

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const response = await signUpMutation({
        variables: { input: data },
      })
      const { token, user } = response.data.signUp
      signIn(token, user)
      navigate('/')
    } catch (err) {
      console.error('Register error:', err)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="mb-8">
        <Logo size="lg" />
      </div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="text-center mb-8">
          <h1 className="text-xl font-bold text-gray-800">Criar conta</h1>
          <p className="text-gray-500 mt-1">Comece a controlar suas finanças ainda hoje</p>
        </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-danger">
              {error.message === 'Este email já está em uso'
                ? 'Este e-mail já está cadastrado'
                : 'Ocorreu um erro. Tente novamente.'}
            </div>
          )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Nome completo"
            type="text"
            placeholder="Seu nome completo"
            icon={<User className="w-4 h-4" />}
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="E-mail"
            type="email"
            placeholder="mail@exemplo.com"
            icon={<Mail className="w-4 h-4" />}
            error={errors.email?.message}
            {...register('email')}
          />

          <div className="flex flex-col gap-1">
            <label className={`font-medium ${errors.password?.message ? 'text-danger' : 'text-gray-700'}`} style={{ fontSize: '14px' }}>
              Senha
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Digite sua senha"
                className={`
                  w-full px-3 pr-10 font-normal border bg-white text-gray-800
                  placeholder:text-gray-400
                  focus:ring-2 focus:ring-brand-base focus:border-brand-base
                  ${errors.password?.message ? 'border-danger focus:ring-danger focus:border-danger' : 'border-gray-300'}
                `}
                style={{ height: '48px', borderRadius: '8px', fontSize: '16px', paddingLeft: '40px' }}
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <Eye className="w-4 h-4" /> : <EyeClosed className="w-4 h-4" />}
              </button>
            </div>
            <span className="text-xs font-normal text-gray-500">A senha deve ter no mínimo 8 caracteres</span>
            {errors.password?.message && (
              <span className="text-xs font-normal text-danger">{errors.password.message}</span>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            isLoading={loading}
            style={{ height: '48px', borderRadius: '8px', fontSize: '16px' }}
          >
            Cadastrar
          </Button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">ou</span>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-4">Já tem uma conta?</p>
          <Link
            to="/login"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 border border-gray-300 rounded-lg text-gray-800 font-medium hover:bg-gray-50 transition-colors"
            style={{ height: '48px', borderRadius: '8px', fontSize: '16px' }}
          >
            <LogIn className="w-4 h-4 text-brand-base" />
            Fazer login
          </Link>
        </div>
      </div>
    </div>
  )
}
