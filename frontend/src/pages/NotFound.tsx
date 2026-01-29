import { Link } from 'react-router-dom'
import { FileQuestion, ArrowLeft, Home } from 'lucide-react'
import { Button } from '../components/ui'
import { Logo } from '../components/Logo'

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="mb-8">
        <Logo size="lg" />
      </div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="flex flex-col items-center text-center">
          <div
            className="flex items-center justify-center bg-red-100 mb-6"
            style={{ width: '64px', height: '64px', borderRadius: '16px' }}
          >
            <FileQuestion className="text-red-600" style={{ width: '32px', height: '32px' }} />
          </div>

          <h1 className="font-bold text-gray-800 mb-2" style={{ fontSize: '72px', lineHeight: '1' }}>
            404
          </h1>

          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Página não encontrada
          </h2>

          <p className="text-gray-500 mb-6">
            A página que você está procurando não existe ou foi movida para outro endereço.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <Link to="/" className="flex-1">
              <Button variant="primary" className="w-full">
                <Home className="w-4 h-4" />
                Ir para o início
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
