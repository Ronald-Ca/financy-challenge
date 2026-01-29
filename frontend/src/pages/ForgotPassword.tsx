import { Link } from 'react-router-dom'
import { Construction, ArrowLeft } from 'lucide-react'
import { Button } from '../components/ui'
import { Logo } from '../components/Logo'

export function ForgotPassword() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="mb-8">
        <Logo size="lg" />
      </div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="flex flex-col items-center text-center">
          <div
            className="flex items-center justify-center bg-yellow-100 mb-6"
            style={{ width: '64px', height: '64px', borderRadius: '16px' }}
          >
            <Construction className="text-yellow-600" style={{ width: '32px', height: '32px' }} />
          </div>

          <h1 className="text-xl font-bold text-gray-800 mb-2">
            Funcionalidade em desenvolvimento
          </h1>

          <p className="text-gray-500 mb-6">
            A recuperação de senha ainda está sendo implementada.
            Em breve você poderá redefinir sua senha por aqui.
          </p>

          <div className="w-full p-4 bg-gray-50 rounded-lg border border-gray-200 mb-6">
            <p className="text-sm text-gray-600">
              Se você esqueceu sua senha, entre em contato com o suporte para obter ajuda.
            </p>
          </div>

          <Link to="/login" className="w-full">
            <Button variant="primary" className="w-full">
              <ArrowLeft className="w-4 h-4" />
              Voltar para o login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
