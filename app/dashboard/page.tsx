'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Link from 'next/link'

// Datos mock mejorados del usuario
const userStats = {
  searches: 12,
  savedTrips: 3,
  destinations: 8,
  totalSpent: 4250,
  favoriteDestination: 'Miami, USA',
  memberSince: '2024-01-15'
}

const recentSearches = [
  { 
    id: 1, 
    destination: 'Bali, Indonesia', 
    date: '2024-01-15', 
    travelers: 2,
    type: 'Lujo',
    budget: 2500,
    status: 'completed'
  },
  { 
    id: 2, 
    destination: 'Paris, Francia', 
    date: '2024-01-10', 
    travelers: 2,
    type: 'Pareja',
    budget: 1800,
    status: 'saved'
  },
  { 
    id: 3, 
    destination: 'Tokio, Japón', 
    date: '2024-01-05', 
    travelers: 1,
    type: 'Económico',
    budget: 1200,
    status: 'pending'
  }
]

const savedTrips = [
  {
    id: 1,
    name: 'Luna de Miel en Bali',
    destination: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    dates: '15-22 Mar 2024',
    totalPrice: 3200,
    travelers: 2,
    type: 'Lujo',
    progress: 75,
    includes: ['Vuelos', 'Hotel 5*', 'Tours', 'Spa']
  },
  {
    id: 2,
    name: 'Aventura en Tokio',
    destination: 'Tokio, Japón',
    image: 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    dates: '10-15 Abr 2024',
    totalPrice: 1850,
    travelers: 1,
    type: 'Económico',
    progress: 30,
    includes: ['Vuelos', 'Hotel 3*', 'Guía local']
  }
]

const recommendedTrips = [
  { 
    id: 1, 
    destination: 'Santorini, Grecia', 
    price: 1500, 
    type: 'Lujo', 
    match: 95,
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&w=400&h=250&fit=crop&crop=center',
    reason: 'Basado en tu interés en destinos de playa'
  },
  { 
    id: 2, 
    destination: 'Cancún, México', 
    price: 750, 
    type: 'Familiar', 
    match: 88,
    image: 'https://images.unsplash.com/photo-1630252421399-ddde79af47b3?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    reason: 'Perfecto para tu próximo viaje familiar'
  },
  { 
    id: 3, 
    destination: 'Bangkok, Tailandia', 
    price: 620, 
    type: 'Económico', 
    match: 92,
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&w=400&h=250&fit=crop&crop=center',
    reason: 'Coincide con tu estilo de viajero económico'
  }
]

// Tipo de viajero con iconos
const travelerTypes = {
  'Económico': { icon: '💰', color: 'green' },
  'Normal': { icon: '⭐', color: 'blue' },
  'Lujo': { icon: '👑', color: 'purple' },
  'Familiar': { icon: '👨‍👩‍👧‍👦', color: 'orange' },
  'Pareja': { icon: '💑', color: 'pink' }
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')
  const [editingPreferences, setEditingPreferences] = useState(false)
  const [userPreferences, setUserPreferences] = useState({
    travelerType: session?.user?.travelerType || 'Normal',
    budgetRange: 'medium',
    interests: ['playa', 'cultura', 'aventura'],
    notifications: true,
    newsletter: true
  })

  useEffect(() => {
    if (status === 'loading') return
    if (!session) {
      router.push('/auth/signin')
    }
  }, [session, status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando tu dashboard...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const handleSavePreferences = () => {
    // Aquí iría la lógica para guardar en la base de datos
    setEditingPreferences(false)
    // Mostrar mensaje de éxito
    alert('Preferencias guardadas correctamente!')
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      completed: 'bg-green-100 text-green-800',
      saved: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800'
    }
    const labels = {
      completed: 'Completado',
      saved: 'Guardado',
      pending: 'Pendiente'
    }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 text-white mb-8 shadow-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                  {session.user?.name?.charAt(0)}
                </div>
                <div>
                  <h1 className="text-4xl font-bold mb-2">
                    ¡Hola, {session.user?.name}! 👋
                  </h1>
                  <p className="text-blue-100 text-lg">
                    Listo para tu próxima aventura {session.user?.travelerType?.toLowerCase()}
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 text-center lg:text-right">
              <div>
                <p className="text-blue-100 text-sm">Miembro desde</p>
                <p className="text-xl font-bold">{new Date(userStats.memberSince).getFullYear()}</p>
              </div>
              <div>
                <p className="text-blue-100 text-sm">Destino favorito</p>
                <p className="text-xl font-bold">{userStats.favoriteDestination}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-2 mb-8">
          <div className="flex space-x-1">
            {[
              { id: 'overview', label: '📊 Resumen', icon: '📊' },
              { id: 'trips', label: '🧳 Mis Viajes', icon: '🧳' },
              { id: 'history', label: '📈 Historial', icon: '📈' },
              { id: 'preferences', label: '⚙️ Preferencias', icon: '⚙️' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="hidden sm:block">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Stats Section - Siempre visible */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Tu Actividad</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-600">Búsquedas realizadas</p>
                    <p className="text-2xl font-bold text-gray-900">{userStats.searches}</p>
                  </div>
                  <div className="text-2xl">🔍</div>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-600">Viajes guardados</p>
                    <p className="text-2xl font-bold text-gray-900">{userStats.savedTrips}</p>
                  </div>
                  <div className="text-2xl">❤️</div>
                </div>

                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-600">Destinos explorados</p>
                    <p className="text-2xl font-bold text-gray-900">{userStats.destinations}</p>
                  </div>
                  <div className="text-2xl">🌎</div>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-600">Total gastado</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(userStats.totalSpent)}</p>
                  </div>
                  <div className="text-2xl">💰</div>
                </div>
              </div>

              {/* Tipo de Viajero */}
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                <h3 className="font-semibold text-gray-900 mb-3">👤 Tu Tipo de Viajero</h3>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">
                    {travelerTypes[session.user?.travelerType as keyof typeof travelerTypes]?.icon}
                  </span>
                  <div>
                    <p className="font-bold text-gray-900 capitalize">{session.user?.travelerType}</p>
                    <p className="text-sm text-gray-600">Preferencia actual</p>
                  </div>
                </div>
              </div>

              {/* Sección de Acciones Rápidas - Mantenemos aquí también */}
              <div className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-4">🚀 Acciones Rápidas</h3>
                <div className="space-y-2">
                  <Link href="/search" className="w-full flex items-center space-x-3 p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group">
                    <span className="text-lg">🔍</span>
                    <span className="font-medium text-blue-700 group-hover:text-blue-800">Buscar Viajes</span>
                  </Link>
                  <Link href="/destinations" className="w-full flex items-center space-x-3 p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group">
                    <span className="text-lg">🌍</span>
                    <span className="font-medium text-green-700 group-hover:text-green-800">Explorar Destinos</span>
                  </Link>
                  <button className="w-full flex items-center space-x-3 p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors group">
                    <span className="text-lg">❤️</span>
                    <span className="font-medium text-purple-700 group-hover:text-purple-800">Mis Favoritos</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('preferences')}
                    className="w-full flex items-center space-x-3 p-3 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors group"
                  >
                    <span className="text-lg">⚙️</span>
                    <span className="font-medium text-orange-700 group-hover:text-orange-800">Preferencias</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Cambia según pestaña */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Pestaña: Resumen (Overview) - MANTENEMOS EL CONTENIDO ORIGINAL + NUEVAS MEJORAS */}
            {activeTab === 'overview' && (
              <>
                {/* Recommended Trips - CONTENIDO ORIGINAL MEJORADO */}
                <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">🌟 Viajes Recomendados para Ti</h2>
                    <Link href="/search" className="text-blue-500 hover:text-blue-600 font-medium">
                      Ver todos →
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recommendedTrips.map((trip) => (
                      <div key={trip.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow group">
                        <div className="relative">
                          <img 
                            src={trip.image} 
                            alt={trip.destination}
                            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                            {trip.match}% match
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-gray-900">{trip.destination}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              trip.type === 'Lujo' ? 'bg-purple-100 text-purple-800' :
                              trip.type === 'Familiar' ? 'bg-orange-100 text-orange-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {trip.type}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{trip.reason}</p>
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-green-600">{formatCurrency(trip.price)}</span>
                            <button className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                              Ver Detalles
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Searches - CONTENIDO ORIGINAL MEJORADO */}
                <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">📈 Búsquedas Recientes</h2>
                    <Link href="/search" className="text-blue-500 hover:text-blue-600 font-medium">
                      Ver historial completo →
                    </Link>
                  </div>
                  
                  <div className="space-y-4">
                    {recentSearches.map((search) => (
                      <div key={search.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <p className="font-medium text-gray-900">{search.destination}</p>
                            {getStatusBadge(search.status)}
                          </div>
                          <p className="text-sm text-gray-600">
                            {new Date(search.date).toLocaleDateString('es-ES')} • 
                            {search.travelers} viajero(s) • 
                            {formatCurrency(search.budget)}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <button className="text-blue-500 hover:text-blue-600 font-medium text-sm">
                            Buscar Again
                          </button>
                          <button className="text-gray-500 hover:text-gray-700 text-sm">
                            ⋮
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats - NUEVA SECCIÓN */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
                    <h3 className="font-semibold mb-2">🎯 Tu Próximo Viaje</h3>
                    <p className="text-2xl font-bold mb-2">Bali, Indonesia</p>
                    <p className="text-purple-100">15-22 Mar 2024</p>
                    <div className="mt-4 w-full bg-purple-400 rounded-full h-2">
                      <div className="bg-white h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                    <p className="text-sm text-purple-100 mt-2">75% planificado</p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white">
                    <h3 className="font-semibold mb-2">💰 Ahorro de Viaje</h3>
                    <p className="text-2xl font-bold mb-2">{formatCurrency(850)}</p>
                    <p className="text-blue-100">Meta: {formatCurrency(2000)}</p>
                    <div className="mt-4 w-full bg-blue-400 rounded-full h-2">
                      <div className="bg-white h-2 rounded-full" style={{ width: '42%' }}></div>
                    </div>
                    <p className="text-sm text-blue-100 mt-2">42% completado</p>
                  </div>
                </div>
              </>
            )}

            {/* Pestaña: Mis Viajes - CONTENIDO NUEVO */}
            {activeTab === 'trips' && (
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">🧳 Mis Viajes Guardados</h2>
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                    + Nuevo Viaje
                  </button>
                </div>

                <div className="space-y-6">
                  {savedTrips.map((trip) => (
                    <div key={trip.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3">
                          <img 
                            src={trip.image} 
                            alt={trip.name}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-1">{trip.name}</h3>
                              <p className="text-gray-600">{trip.destination} • {trip.dates}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              trip.type === 'Lujo' ? 'bg-purple-100 text-purple-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {trip.type}
                            </span>
                          </div>

                          {/* Progress Bar */}
                          <div className="mb-4">
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                              <span>Progreso de planificación</span>
                              <span>{trip.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${trip.progress}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {trip.includes.map((item, index) => (
                              <span 
                                key={index}
                                className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full font-medium"
                              >
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-2xl font-bold text-green-600">{formatCurrency(trip.totalPrice)}</p>
                              <p className="text-sm text-gray-600">Para {trip.travelers} viajero(s)</p>
                            </div>
                            <div className="flex space-x-2">
                              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                                Continuar
                              </button>
                              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                                Editar
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pestaña: Historial - CONTENIDO NUEVO */}
            {activeTab === 'history' && (
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">📈 Historial Completo</h2>
                
                <div className="space-y-4">
                  {[...recentSearches, ...recentSearches.map(search => ({...search, id: search.id + 3}))].map((search) => (
                    <div key={search.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600">✈️</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{search.destination}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(search.date).toLocaleDateString('es-ES')} • 
                            {search.travelers} viajero(s) • 
                            {formatCurrency(search.budget)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getStatusBadge(search.status)}
                        <button className="text-blue-500 hover:text-blue-600 font-medium text-sm">
                          Repetir
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pestaña: Preferencias - CONTENIDO NUEVO */}
            {activeTab === 'preferences' && (
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">⚙️ Mis Preferencias</h2>
                  {!editingPreferences ? (
                    <button 
                      onClick={() => setEditingPreferences(true)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                    >
                      Editar Preferencias
                    </button>
                  ) : (
                    <div className="flex space-x-2">
                      <button 
                        onClick={handleSavePreferences}
                        className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
                      >
                        Guardar
                      </button>
                      <button 
                        onClick={() => setEditingPreferences(false)}
                        className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        Cancelar
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Tipo de Viajero */}
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-4">👤 Tipo de Viajero</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                      {Object.entries(travelerTypes).map(([type, config]) => (
                        <button
                          key={type}
                          onClick={() => editingPreferences && setUserPreferences(prev => ({...prev, travelerType: type}))}
                          className={`p-3 rounded-lg text-center transition-all ${
                            userPreferences.travelerType === type
                              ? 'bg-blue-500 text-white shadow-md'
                              : editingPreferences
                              ? 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                              : 'bg-gray-100 text-gray-500 cursor-not-allowed'
                          }`}
                          disabled={!editingPreferences}
                        >
                          <div className="text-lg mb-1">{config.icon}</div>
                          <div className="text-sm font-medium">{type}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Rango de Presupuesto */}
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-4">💰 Rango de Presupuesto</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: 'low', label: 'Económico', desc: 'Hasta $500' },
                        { value: 'medium', label: 'Moderado', desc: '$500 - $1500' },
                        { value: 'high', label: 'Premium', desc: '$1500+' }
                      ].map((range) => (
                        <button
                          key={range.value}
                          onClick={() => editingPreferences && setUserPreferences(prev => ({...prev, budgetRange: range.value}))}
                          className={`p-3 rounded-lg text-center transition-all ${
                            userPreferences.budgetRange === range.value
                              ? 'bg-green-500 text-white shadow-md'
                              : editingPreferences
                              ? 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                              : 'bg-gray-100 text-gray-500 cursor-not-allowed'
                          }`}
                          disabled={!editingPreferences}
                        >
                          <div className="font-medium">{range.label}</div>
                          <div className="text-xs opacity-75">{range.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Intereses */}
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-4">🎯 Intereses de Viaje</h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { value: 'playa', label: '🏖️ Playa', icon: '🏖️' },
                        { value: 'montaña', label: '⛰️ Montaña', icon: '⛰️' },
                        { value: 'ciudad', label: '🏙️ Ciudad', icon: '🏙️' },
                        { value: 'aventura', label: '🧗 Aventura', icon: '🧗' },
                        { value: 'cultura', label: '🎭 Cultura', icon: '🎭' },
                        { value: 'gastronomia', label: '🍜 Gastronomía', icon: '🍜' },
                        { value: 'shopping', label: '🛍️ Shopping', icon: '🛍️' },
                        { value: 'naturaleza', label: '🌳 Naturaleza', icon: '🌳' }
                      ].map((interest) => (
                        <button
                          key={interest.value}
                          onClick={() => {
                            if (editingPreferences) {
                              setUserPreferences(prev => ({
                                ...prev,
                                interests: prev.interests.includes(interest.value)
                                  ? prev.interests.filter(i => i !== interest.value)
                                  : [...prev.interests, interest.value]
                              }))
                            }
                          }}
                          className={`px-3 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                            userPreferences.interests.includes(interest.value)
                              ? 'bg-purple-500 text-white shadow-md'
                              : editingPreferences
                              ? 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                              : 'bg-gray-100 text-gray-500 cursor-not-allowed'
                          }`}
                          disabled={!editingPreferences}
                        >
                          <span>{interest.icon}</span>
                          <span>{interest.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Footer - OPCIONAL: Puedes mantenerlo o removerlo si prefieres solo el sidebar */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🚀 Acciones Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link href="/search" className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center hover:bg-blue-100 transition-colors group">
              <div className="text-2xl mb-2">🔍</div>
              <p className="font-medium text-blue-700 group-hover:text-blue-800">Buscar Viajes</p>
            </Link>
            <Link href="/destinations" className="bg-green-50 border border-green-200 rounded-xl p-4 text-center hover:bg-green-100 transition-colors group">
              <div className="text-2xl mb-2">🌍</div>
              <p className="font-medium text-green-700 group-hover:text-green-800">Explorar Destinos</p>
            </Link>
            <button className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center hover:bg-purple-100 transition-colors group">
              <div className="text-2xl mb-2">❤️</div>
              <p className="font-medium text-purple-700 group-hover:text-purple-800">Favoritos</p>
            </button>
            <button 
              onClick={() => setActiveTab('preferences')}
              className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center hover:bg-orange-100 transition-colors group"
            >
              <div className="text-2xl mb-2">⚙️</div>
              <p className="font-medium text-orange-700 group-hover:text-orange-800">Preferencias</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}