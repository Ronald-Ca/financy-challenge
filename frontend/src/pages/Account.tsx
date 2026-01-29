import { useEffect } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { User, Mail, LogOut } from 'lucide-react'
import { Input, Button } from '../components/ui'
import { ME_QUERY } from '../graphql/queries'
import { UPDATE_USER_MUTATION } from '../graphql/mutations'
import { useAuth } from '../contexts/AuthContext'

interface AccountFormData {
  name: string
}

export function Account() {
  const { user: authUser, signOut } = useAuth()
  const navigate = useNavigate()
  const { data, loading } = useQuery(ME_QUERY)
  const [updateUser, { loading: updating }] = useMutation(UPDATE_USER_MUTATION, {
    refetchQueries: [{ query: ME_QUERY }],
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AccountFormData>({
    defaultValues: {
      name: '',
    },
  })

  const user = data?.me || authUser

  useEffect(() => {
    if (user?.name) {
      reset({
        name: user.name,
      })
    }
  }, [user, reset])

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }

  const onSubmit = async (formData: AccountFormData) => {
    try {
      await updateUser({
        variables: {
          input: {
            name: formData.name,
          },
        },
      })
    } catch (err) {
      console.error('Update user error:', err)
    }
  }

  const handleSignOut = () => {
    signOut()
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-base" />
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center" style={{ paddingTop: '48px' }}>
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200" style={{ padding: '32px' }}>
        <div className="flex flex-col items-center mb-8">
          <div className="rounded-full bg-gray-300 text-gray-800 flex items-center justify-center font-medium mb-4" style={{ width: '64px', height: '64px', fontSize: '24px' }}>
            {user ? getInitials(user.name) : 'U'}
          </div>
          <h1 className="text-xl font-bold text-gray-800">{user?.name}</h1>
          <p className="text-gray-500 mt-1">{user?.email}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Nome completo"
            icon={<User className="w-4 h-4" />}
            error={errors.name?.message}
            {...register('name', { required: 'Nome é obrigatório' })}
          />

          <Input
            label="E-mail"
            icon={<Mail className="w-4 h-4" />}
            value={user?.email || ''}
            disabled
            helper="O e-mail não pode ser alterado"
          />

          <Button
            type="submit"
            className="w-full"
            isLoading={updating}
            style={{ height: '48px', borderRadius: '8px', fontSize: '16px' }}
          >
            Salvar alterações
          </Button>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            style={{ height: '48px', borderRadius: '8px', fontSize: '16px' }}
          >
            <LogOut className="text-danger" style={{ width: '15px', height: '15px' }} />
            Sair da conta
          </button>
        </form>
      </div>
    </div>
  )
}
