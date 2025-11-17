'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

// Cambié a export default function
export default function Header() {
  const { data: session } = useSession()

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/60 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Travelbudget</span>
              <p className="text-xs text-gray-500">Encuentra tu viaje perfecto</p>
            </div>
          </Link>

          {/* Navegación */}
          <nav className="hidden lg:flex space-x-8">
            <Link href="/" className="text-gray-600 hover:text-blue-500 font-medium transition-colors duration-200">Inicio</Link>
            <Link href="/search" className="text-gray-600 hover:text-blue-500 font-medium transition-colors duration-200">Buscar</Link>
            <Link href="/destinations" className="text-gray-600 hover:text-blue-500 font-medium transition-colors duration-200">Destinos</Link>
            {session && (
              <Link href="/dashboard" className="text-gray-600 hover:text-blue-500 font-medium transition-colors duration-200">Mi Cuenta</Link>
            )}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {session ? (
              <div className="flex items-center space-x-4">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{session.user?.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{session.user?.travelerType}</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {session.user?.name?.charAt(0)}
                </div>
                <button
                  onClick={() => signOut()}
                  className="text-gray-600 hover:text-red-500 font-medium transition-colors duration-200"
                >
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/auth/signin" className="text-gray-600 hover:text-blue-500 font-medium transition-colors duration-200">
                  Iniciar Sesión
                   </Link>
                <Link href="/auth/signup" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2.5 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 shadow-sm hover:shadow-md">
                  Registrarse
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}