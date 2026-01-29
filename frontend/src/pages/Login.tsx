import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useMutation } from '@apollo/client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Lock, UserPlus, Eye, EyeClosed } from 'lucide-react'
import { SIGN_IN_MUTATION } from '../graphql/mutations'
import { useAuth } from '../contexts/AuthContext'
import { Input, Button } from '../components/ui'
import { Logo } from '../components/Logo'

const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
})

type LoginFormData = z.infer<typeof loginSchema>

export function Login() {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const [signInMutation, { loading, error }] = useMutation(SIGN_IN_MUTATION)

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await signInMutation({
        variables: { input: data },
      })
      const { token, user } = response.data.signIn
      signIn(token, user)
      navigate('/')
    } catch (err) {
      console.error('Login error:', err)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="mb-8">
        <Logo size="lg" />
      </div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="text-center mb-8">
          <h1 className="text-xl font-bold text-gray-800">Fazer login</h1>
          <p className="text-gray-500 mt-1">Entre na sua conta para continuar</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-danger">
            {error.message === 'Credenciais inválidas'
              ? 'E-mail ou senha incorretos'
              : 'Ocorreu um erro. Tente novamente.'}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="E-mail"
            type="email"
            placeholder="mail@exemplo.com"
            autoComplete="email"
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
                autoComplete="current-password"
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
            {errors.password?.message && (
              <span className="text-xs font-normal text-danger">{errors.password.message}</span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-brand-base focus:ring-brand-base"
              />
              Lembrar-me
            </label>
            <Link to="/recuperar-senha" className="text-sm text-brand-base hover:underline">
              Recuperar senha
            </Link>
          </div>

          <Button type="submit" className="w-full" isLoading={loading}>
            Entrar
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
          <p className="text-sm text-gray-600 mb-4">Ainda não tem uma conta?</p>
          <Link
            to="/cadastro"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            Criar conta
          </Link>
        </div>
      </div>
    </div>
  )
}
