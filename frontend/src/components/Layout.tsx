import { Outlet, NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Logo } from './Logo'

export function Layout() {
  const { user } = useAuth()

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }

  const navItems = [
    { to: '/', label: 'Dashboard' },
    { to: '/transacoes', label: 'Transações' },
    { to: '/categorias', label: 'Categorias' },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Logo size="sm" />

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-brand-base'
                        : 'text-gray-500 hover:text-gray-800'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <NavLink
              to="/perfil"
              className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-gray-200 transition-all"
            >
              <div className="rounded-full bg-gray-300 text-gray-800 flex items-center justify-center font-medium" style={{ width: '36px', height: '36px', fontSize: '14px' }}>
                {user ? getInitials(user.name) : 'U'}
              </div>
            </NavLink>
          </div>
        </div>
      </header>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="flex justify-around py-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-4 py-1 text-sm font-semibold ${
                  isActive ? 'text-brand-base' : 'text-gray-500'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
        <Outlet />
      </main>
    </div>
  )
}
