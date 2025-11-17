'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Header from '../components/Header'
import { useExchangeRates } from '../hooks/useExchangeRates'
import { useFlights } from '../hooks/useFlights'
import { useHotels } from '../hooks/useHotels'
import { useBudget } from '../hooks/useBudget'
import BudgetCalculator from '../components/BudgetCalculator'
import FavoriteButton from '../components/FavoriteButton'
import ActivitiesRecommendations from '../components/ActivitiesRecommendations'

// Datos mock para destinos populares
const popularDestinations = [
  {
    id: 1,
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 1250,
    days: 7,
    rating: 4.9,
    type: 'Lujo' as const,
    description: 'Playas paradisíacas y cultura única',
    airport: 'DPS'
  },
  {
    id: 2,
    name: 'Tokio, Japón',
    image: 'https://images.unsplash.com/photo-1551641506-ee5bf4cb45f1?q=80&w=1484&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 980,
    days: 5,
    rating: 4.8,
    type: 'Normal' as const,
    description: 'Tecnología y tradición en armonía',
    airport: 'HND'
  },
  {
    id: 3,
    name: 'Paris, Francia',
    image: 'https://plus.unsplash.com/premium_photo-1661919210043-fd847a58522d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 890,
    days: 4,
    rating: 4.7,
    type: 'Pareja' as const,
    description: 'La ciudad del amor y la luz',
    airport: 'CDG'
  }
]

// Datos de actividades por tipo de viajero y destino
const destinationActivities = {
  'MIA': {
    ECONOMIC: [
      { name: 'Visitar South Beach (gratis)', type: 'playa', price: 0, duration: '2-3 horas', emoji: '🏖️' },
      { name: 'Recorrer Little Havana', type: 'cultura', price: 0, duration: '2 horas', emoji: '🎵' },
      { name: 'Food trucks en Wynwood', type: 'comida', price: 15, duration: '1 hora', emoji: '🍔' },
      { name: 'Parque Bayfront', type: 'naturaleza', price: 0, duration: '1 hora', emoji: '🌳' }
    ],
    NORMAL: [
      { name: 'Tour en barco por las islas', type: 'tour', price: 45, duration: '3 horas', emoji: '⛵' },
      { name: 'Cena en restaurante cubano', type: 'comida', price: 35, duration: '2 horas', emoji: '🍽️' },
      { name: 'Visitar Vizcaya Museum', type: 'cultura', price: 22, duration: '2 horas', emoji: '🏰' },
      { name: 'Compras en Bayside Marketplace', type: 'shopping', price: 50, duration: '3 horas', emoji: '🛍️' }
    ],
    LUXURY: [
      { name: 'Yate privado al atardecer', type: 'lujo', price: 300, duration: '4 horas', emoji: '🛥️' },
      { name: 'Cena en restaurante 5 estrellas', type: 'gourmet', price: 150, duration: '3 horas', emoji: '⭐' },
      { name: 'Spa de lujo en South Beach', type: 'relax', price: 200, duration: '3 horas', emoji: '💆‍♀️' },
      { name: 'Helicopter tour sobre Miami', type: 'aventura', price: 250, duration: '1 hora', emoji: '🚁' }
    ],
    FAMILY: [
      { name: 'Zoológico de Miami', type: 'familia', price: 25, duration: '4 horas', emoji: '🐾' },
      { name: 'Acuario de Miami', type: 'educativo', price: 30, duration: '3 horas', emoji: '🐠' },
      { name: 'Parque de diversiones', type: 'diversion', price: 45, duration: '5 horas', emoji: '🎢' },
      { name: 'Museo para niños', type: 'educativo', price: 15, duration: '2 horas', emoji: '🧩' }
    ],
    COUPLE: [
      { name: 'Paseo romántico en South Beach', type: 'romantico', price: 0, duration: '2 horas', emoji: '💑' },
      { name: 'Cena con vista al mar', type: 'romantico', price: 80, duration: '2 horas', emoji: '🌅' },
      { name: 'Tour de arte en Wynwood', type: 'cultura', price: 25, duration: '2 horas', emoji: '🎨' },
      { name: 'Crucero al atardecer', type: 'romantico', price: 65, duration: '2 horas', emoji: '🌇' }
    ]
  },
  'CDG': {
    // París - puedes agregar más destinos después
    ECONOMIC: [
      { name: 'Torre Eiffel (exterior)', type: 'cultura', price: 0, duration: '1 hora', emoji: '🗼' },
      { name: 'Notre Dame (exterior)', type: 'cultura', price: 0, duration: '1 hora', emoji: '⛪' },
      { name: 'Pique-nique en Jardines de Luxemburgo', type: 'naturaleza', price: 15, duration: '2 horas', emoji: '🧺' }
    ],
    NORMAL: [
      { name: 'Subir a la Torre Eiffel', type: 'cultura', price: 25, duration: '2 horas', emoji: '🗼' },
      { name: 'Museo del Louvre', type: 'cultura', price: 17, duration: '4 horas', emoji: '🎨' }
    ],
    LUXURY: [
      { name: 'Cena en restaurante con estrella Michelin', type: 'gourmet', price: 200, duration: '3 horas', emoji: '⭐' },
      { name: 'Tour privado por Versalles', type: 'lujo', price: 300, duration: '6 horas', emoji: '🏰' }
    ]
  }
  // Agrega más destinos según necesites
}

// Mapeo de aeropuertos a ciudades para hoteles
const airportToCity: {[key: string]: string} = {
  'MIA': 'MIA', 'BOG': 'BOG', 'LIM': 'LIM', 'SCL': 'SCL',
  'MAD': 'MAD', 'CDG': 'CDG', 'JFK': 'JFK', 'LAX': 'LAX',
  'HND': 'TYO', 'DPS': 'DPS', 'SYD': 'SYD'
}

type TravelerType = 'Económico' | 'Normal' | 'Lujo' | 'Familiar' | 'Pareja'
type Currency = 'USD' | 'CLP' | 'EUR' | 'MXN' | 'ARS' | 'BRL'
type SearchTab = 'flights' | 'hotels' | 'packages'

// Símbolos de moneda
const currencySymbols = {
  USD: '$',
  CLP: '$',
  EUR: '€',
  MXN: '$',
  ARS: '$',
  BRL: 'R$'
}

// Formatear precio según moneda
const formatPrice = (amount: number, currency: Currency): string => {
  const symbol = currencySymbols[currency]
  
  if (currency === 'CLP' || currency === 'ARS') {
    return `${symbol}${amount.toLocaleString('es-CL')}`
  } else if (currency === 'EUR') {
    return `${symbol}${amount.toLocaleString('de-DE')}`
  } else if (currency === 'BRL') {
    return `${symbol}${amount.toLocaleString('pt-BR')}`
  } else {
    return `${symbol}${amount.toLocaleString('en-US')}`
  }
}

export default function SearchPage() {
  const [activeTab, setActiveTab] = useState<SearchTab>('flights')
  const [selectedType, setSelectedType] = useState<TravelerType | 'Todos'>('Todos')
  const [currency, setCurrency] = useState<Currency>('USD')
  
  // Estado para parámetros de búsqueda
  const [searchParams, setSearchParams] = useState({
    // Vuelos
    origin: 'SCL',
    destination: 'MIA',
    date: '2025-12-15',
    travelers: 2,
  
    // Hoteles
    city: 'MIA',
    checkIn: '2025-12-15',
    checkOut: '2025-12-18',
    adults: 2
  })

  const { rates, loading: ratesLoading, error: ratesError } = useExchangeRates()
  const { flights, loading: flightsLoading, error: flightsError, searchFlights } = useFlights()
  const { hotels, loading: hotelsLoading, error: hotelsError, searchHotels } = useHotels()
  
  // Estados para la calculadora de presupuesto
  const [selectedFlight, setSelectedFlight] = useState<any>(null)
  const [selectedHotel, setSelectedHotel] = useState<any>(null)
  const [showBudget, setShowBudget] = useState(false)
  const [totalBudget, setTotalBudget] = useState<number>(0)

  // Efecto para sincronizar destino de vuelo con ciudad de hotel
  useEffect(() => {
    const city = airportToCity[searchParams.destination] || searchParams.destination
    setSearchParams(prev => ({
      ...prev,
      city: city
    }))
  }, [searchParams.destination])

  const handleSearch = () => {
    if (activeTab === 'flights') {
      searchFlights({
        origin: searchParams.origin,
        destination: searchParams.destination,
        date: searchParams.date,
        travelers: searchParams.travelers
      })
    } else if (activeTab === 'hotels') {
      searchHotels({
        city: searchParams.city,
        checkIn: searchParams.checkIn,
        checkOut: searchParams.checkOut,
        adults: searchParams.adults
      })
    }
  }

  const handlePopularDestination = (destination: typeof popularDestinations[0]) => {
    setSearchParams(prev => ({
      ...prev,
      destination: destination.airport,
      city: airportToCity[destination.airport] || destination.airport
    }))
    setActiveTab('packages')
  }

  // Calcular días de estadía
  const calculateDays = () => {
    const checkIn = new Date(searchParams.checkIn)
    const checkOut = new Date(searchParams.checkOut)
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const loading = flightsLoading || hotelsLoading || ratesLoading

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100">
      <Header />
      
      {/* Banner de estado de tasas de cambio */}
      {(ratesLoading || ratesError) && (
        <div className={`border-b ${
          ratesLoading ? 'bg-blue-50 border-blue-200' : 
          'bg-yellow-50 border-yellow-200'
        }`}>
          <div className="container mx-auto px-6 py-2">
            <div className="flex items-center justify-center text-sm">
              {ratesLoading ? (
                <>
                  <div className="w-3 h-3 border-t-2 border-blue-500 border-solid rounded-full animate-spin mr-2"></div>
                  <span className="text-blue-700">Actualizando tasas de cambio...</span>
                </>
              ) : ratesError ? (
                <>
                  <span className="text-yellow-700">⚠️ {ratesError}</span>
                </>
              ) : null}
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar - Filtros */}
          <div className="lg:w-1/4">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/60 p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Búsqueda</h2>
                <button 
                  onClick={() => {
                    setSelectedType('Todos')
                    setSearchParams({
                      origin: 'SCL',
                      destination: 'MIA',
                      date: '2025-12-15',
                      travelers: 2,
                      city: 'MIA',
                      checkIn: '2025-12-15',
                      checkOut: '2025-12-18',
                      adults: 2
                    })
                    setSelectedFlight(null)
                    setSelectedHotel(null)
                    setShowBudget(false)
                    setTotalBudget(0)
                  }}
                  className="text-sm text-blue-500 hover:text-blue-600 font-medium"
                >
                  Reiniciar
                </button>
              </div>
              
              {/* Selector de Moneda */}
              <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
                <label className="block text-sm font-semibold text-gray-700 mb-3">💱 Moneda</label>
                
                <select 
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="USD">USD - Dólar Americano ($)</option>
                  <option value="CLP">CLP - Peso Chileno ($)</option>
                  <option value="EUR">EUR - Euro (€)</option>
                  <option value="MXN">MXN - Peso Mexicano ($)</option>
                  <option value="ARS">ARS - Peso Argentino ($)</option>
                  <option value="BRL">BRL - Real Brasileño (R$)</option>
                </select>
                
                <div className="mt-2 text-xs text-gray-500 space-y-1">
                  <p>1 USD = {formatPrice(rates.CLP, 'CLP')} CLP</p>
                  <p>1 USD = {formatPrice(rates.EUR, 'EUR')} EUR</p>
                </div>
              </div>

              {/* Navegación entre pestañas */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">🔍 Tipo de Búsqueda</h3>
                <div className="space-y-2">
                  {[
                    { key: 'flights', label: '✈️ Solo Vuelos', icon: '✈️' },
                    { key: 'hotels', label: '🏨 Solo Hoteles', icon: '🏨' },
                    { key: 'packages', label: '🎯 Paquetes', icon: '🎯' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key as SearchTab)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 border flex items-center space-x-3 ${
                        activeTab === tab.key 
                          ? 'bg-blue-500 text-white border-blue-500 shadow-sm' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className="text-lg">{tab.icon}</span>
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Filtro por tipo de viajero */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <span className="mr-2">👤</span>
                  Tipo de Viajero
                </h3>
                <div className="space-y-2">
                  {['Todos', 'Económico', 'Normal', 'Lujo', 'Familiar', 'Pareja'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type as any)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 border flex items-center justify-between ${
                        selectedType === type 
                          ? 'bg-blue-500 text-white border-blue-500 shadow-sm' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span>{type}</span>
                      {selectedType === type && (
                        <span className="text-sm">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Información de búsqueda actual */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-2">📍 Búsqueda Actual</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>Origen:</strong> {searchParams.origin}</p>
                  <p><strong>Destino:</strong> {searchParams.destination}</p>
                  <p><strong>Fechas:</strong> {searchParams.date}</p>
                  {activeTab === 'hotels' && (
                    <>
                      <p><strong>Ciudad:</strong> {searchParams.city}</p>
                      <p><strong>Noches:</strong> {calculateDays()}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="lg:w-3/4">
            {/* Header de búsqueda */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/60 p-8 mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {activeTab === 'flights' ? '✈️' : activeTab === 'hotels' ? '🏨' : '🎯'} 
                    Encuentra Tu Viaje Ideal
                  </h1>
                  <p className="text-gray-600 text-lg">
                    {activeTab === 'flights' && 'Busca los mejores vuelos a tu destino'}
                    {activeTab === 'hotels' && 'Encuentra alojamiento perfecto'}
                    {activeTab === 'packages' && 'Paquetes completos: vuelo + hotel'}
                  </p>
                </div>
                
                {/* Presupuesto total si está calculado */}
                {totalBudget > 0 && (
                  <div className="mt-4 lg:mt-0">
                    <div className="bg-green-50 rounded-lg px-4 py-2 border border-green-200">
                      <p className="text-sm text-green-700 font-medium">
                        💰 Presupuesto Total: {formatPrice(totalBudget, currency)}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Formulario de búsqueda dinámico */}
              <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  {/* Campos comunes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {activeTab === 'hotels' ? '🏙️ Ciudad' : '🛫 Origen'}
                    </label>
                    <input 
                      value={activeTab === 'hotels' ? searchParams.city : searchParams.origin}
                      onChange={(e) => activeTab === 'hotels' 
                        ? setSearchParams(prev => ({...prev, city: e.target.value.toUpperCase()}))
                        : setSearchParams(prev => ({...prev, origin: e.target.value.toUpperCase()}))
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={activeTab === 'hotels' ? "Ej: MIA" : "Ej: SCL"}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {activeTab === 'hotels' ? '🏨 Tipo' : '🛬 Destino'}
                    </label>
                    {activeTab === 'hotels' ? (
                      <select className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option>Todos los hoteles</option>
                        <option>Hoteles de lujo</option>
                        <option>Boutique</option>
                        <option>Económicos</option>
                      </select>
                    ) : (
                      <input 
                        value={searchParams.destination}
                        onChange={(e) => setSearchParams(prev => ({...prev, destination: e.target.value.toUpperCase()}))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Ej: MIA"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {activeTab === 'hotels' ? '📅 Check-in' : '📅 Fecha'}
                    </label>
                    <input 
                      type="date"
                      value={activeTab === 'hotels' ? searchParams.checkIn : searchParams.date}
                      onChange={(e) => activeTab === 'hotels'
                        ? setSearchParams(prev => ({...prev, checkIn: e.target.value}))
                        : setSearchParams(prev => ({...prev, date: e.target.value}))
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {activeTab === 'hotels' ? '👥 Adultos' : '👥 Viajeros'}
                    </label>
                    <select 
                      value={activeTab === 'hotels' ? searchParams.adults : searchParams.travelers}
                      onChange={(e) => activeTab === 'hotels'
                        ? setSearchParams(prev => ({...prev, adults: parseInt(e.target.value)}))
                        : setSearchParams(prev => ({...prev, travelers: parseInt(e.target.value)}))
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {[1, 2, 3, 4].map(num => (
                        <option key={num} value={num}>
                          {num} {activeTab === 'hotels' ? 'adultos' : 'viajeros'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {activeTab === 'hotels' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">📅 Check-out</label>
                      <input 
                        type="date"
                        value={searchParams.checkOut}
                        onChange={(e) => setSearchParams(prev => ({...prev, checkOut: e.target.value}))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">🏨 Noches</label>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600">{calculateDays()} noches</span>
                        <span className="text-sm text-gray-400">({searchParams.checkIn} - {searchParams.checkOut})</span>
                      </div>
                    </div>
                  </div>
                )}

                <button 
                  onClick={handleSearch}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3.5 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-lg"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin mr-2"></div>
                      {activeTab === 'flights' ? 'Buscando vuelos...' : 
                       activeTab === 'hotels' ? 'Buscando hoteles...' : 
                       'Buscando paquetes...'}
                    </div>
                  ) : (
                    `🔍 Buscar ${activeTab === 'flights' ? 'Vuelos' : activeTab === 'hotels' ? 'Hoteles' : 'Paquetes'}`
                  )}
                </button>
              </div>
            </div>

            {/* Destinos Populares */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/60 p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">🌟 Destinos Populares</h2>
                <Link href="/destinations" className="text-blue-500 hover:text-blue-600 font-medium">
                  Ver todos →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {popularDestinations.map((destination) => (
                  <div 
                    key={destination.id}
                    onClick={() => handlePopularDestination(destination)}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200/60 group cursor-pointer"
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={destination.image} 
                        alt={destination.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-sm">
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-500 text-sm">⭐</span>
                          <span className="font-semibold text-gray-900">{destination.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                        {destination.name}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {destination.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-1">
                          <span>📅</span>
                          <span>{destination.days} días</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span>✈️</span>
                          <span>Vuelo incluido</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-2xl font-bold text-green-600">
                            {formatPrice(destination.price, currency)}
                          </p>
                          <p className="text-sm text-gray-600">por persona</p>
                        </div>
                        <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                          destination.type === 'Lujo' ? 'bg-purple-100 text-purple-800' :
                          destination.type === 'Normal' ? 'bg-blue-100 text-blue-800' :
                          'bg-pink-100 text-pink-800'
                        }`}>
                          {destination.type}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resultados de Búsqueda */}
            <div className="space-y-8">
              {/* Resultados de Vuelos */}
              {(activeTab === 'flights' || activeTab === 'packages') && flights.length > 0 && (
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/60 p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">✈️ Vuelos Encontrados</h2>
                    <span className="text-sm text-gray-600">{flights.length} resultados</span>
                  </div>

                  <div className="space-y-4">
                    {flights.map((flight) => (
                      <div key={flight.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-4 mb-4">
                              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-blue-600 text-lg">✈️</span>
                              </div>
                              <div>
                                <h3 className="font-bold text-lg">{flight.airline}</h3>
                                <p className="text-sm text-gray-600">{flight.flightNumber} • {flight.aircraft}</p>
                              </div>
                              {/* === BOTÓN FAVORITO AGREGADO === */}
                              <div className="ml-auto">
                                <FavoriteButton 
                                  type="flight"
                                  itemId={flight.id}
                                  itemData={flight}
                                  size="md"
                                />
                              </div>
                              {/* === FIN BOTÓN FAVORITO === */}
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="font-semibold">🛫 Salida</p>
                                <p>{flight.departure.airport} - {flight.departure.city}</p>
                                <p>{flight.departure.time} • {flight.departure.date}</p>
                              </div>
                              <div className="text-center">
                                <p className="font-semibold">⏱️ Duración</p>
                                <p>{flight.duration}</p>
                                <p className="text-xs text-gray-500">{flight.stops} escala(s)</p>
                              </div>
                              <div>
                                <p className="font-semibold">🛬 Llegada</p>
                                <p>{flight.arrival.airport} - {flight.arrival.city}</p>
                                <p>{flight.arrival.time} • {flight.arrival.date}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right ml-6">
                            <p className="text-3xl font-bold text-green-600">{formatPrice(flight.price, currency)}</p>
                            <p className="text-sm text-gray-600">{flight.currency}</p>
                            <button 
                              onClick={() => {
                                setSelectedFlight(flight)
                                setShowBudget(true)
                              }}
                              className="mt-3 bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                            >
                              {selectedFlight?.id === flight.id ? '✅ Seleccionado' : 'Seleccionar'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {flightsError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mt-4">
                      ❌ {flightsError}
                    </div>
                  )}
                </div>
              )}

              {/* Resultados de Hoteles */}
              {(activeTab === 'hotels' || activeTab === 'packages') && hotels.length > 0 && (
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/60 p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">🏨 Hoteles Encontrados</h2>
                    <span className="text-sm text-gray-600">{hotels.length} resultados</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {hotels.map((hotel) => (
                      <div key={hotel.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative">
                          <img 
                            src={hotel.image} 
                            alt={hotel.name}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <FavoriteButton 
                              type="hotel"
                              itemId={hotel.id}
                              itemData={hotel}
                              size="md"
                            />
                          </div>
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-sm">
                            <div className="flex items-center space-x-1">
                              <span className="text-yellow-500 text-sm">⭐</span>
                              <span className="font-semibold text-gray-900">{hotel.rating.toFixed(1)}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-6">
                          <h3 className="font-bold text-lg text-gray-900 mb-2">{hotel.name}</h3>
                          
                          <p className="text-gray-600 text-sm mb-3 flex items-center">
                            <span className="mr-2">📍</span>
                            {hotel.location.city} • {hotel.location.address}
                          </p>
                          
                          <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                            {hotel.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-2 mb-4">
                            {hotel.amenities.slice(0, 3).map((amenity) => (
                              <span 
                                key={amenity}
                                className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full font-medium"
                              >
                                {amenity}
                              </span>
                            ))}
                            {hotel.amenities.length > 3 && (
                              <span className="text-gray-500 text-xs bg-gray-100 px-2 py-1 rounded-full">
                                +{hotel.amenities.length - 3} más
                              </span>
                            )}
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-2xl font-bold text-green-600">{formatPrice(hotel.price, currency)}</p>
                              <p className="text-sm text-gray-600">por noche • {hotel.currency}</p>
                            </div>
                            <button 
                              onClick={() => {
                                setSelectedHotel(hotel)
                                setShowBudget(true)
                              }}
                              className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
                            >
                              {selectedHotel?.id === hotel.id ? '✅ Seleccionado' : 'Seleccionar'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {hotelsError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mt-4">
                      ❌ {hotelsError}
                    </div>
                  )}
                </div>
              )}

              {/* Mensaje cuando no hay resultados */}
              {((activeTab === 'flights' && flights.length === 0 && !flightsLoading) ||
                (activeTab === 'hotels' && hotels.length === 0 && !hotelsLoading)) && (
                <div className="text-center py-16 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/60">
                  <div className="text-8xl mb-6">
                    {activeTab === 'flights' ? '✈️' : '🏨'}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {activeTab === 'flights' ? 'No se encontraron vuelos' : 'No se encontraron hoteles'}
                  </h3>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
                    {activeTab === 'flights' 
                      ? 'Prueba ajustando los filtros o selecciona otras fechas.'
                      : 'Intenta con otra ciudad o ajusta las fechas de tu búsqueda.'
                    }
                  </p>
                  <button 
                    onClick={handleSearch}
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-10 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    🔍 Intentar Nuevamente
                  </button>
                </div>
              )}
            </div>

            {/* Calculadora de Presupuestos - CORREGIDO */}
            {(selectedFlight || selectedHotel) && (
              <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/60 p-8 mt-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">💰 Calculadora de Presupuesto</h2>
                  <button 
                    onClick={() => setShowBudget(!showBudget)}
                    className="text-blue-500 hover:text-blue-600 font-medium"
                  >
                    {showBudget ? 'Ocultar' : 'Mostrar'} Calculadora
                  </button>
                </div>

                {showBudget && (
                  <>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                      {/* Resumen de selección */}
                      <div className="lg:col-span-1 space-y-4">
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                          <h4 className="font-semibold text-gray-900 mb-3">📋 Resumen Seleccionado</h4>
                          
                          {selectedFlight && (
                            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="font-semibold text-blue-900">✈️ Vuelo Seleccionado</p>
                              <p className="text-sm text-blue-700">{selectedFlight.airline}</p>
                              <p className="text-lg font-bold text-blue-900">
                                {formatPrice(selectedFlight.price, currency)}
                              </p>
                            </div>
                          )}
                          
                          {selectedHotel && (
                            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                              <p className="font-semibold text-green-900">🏨 Hotel Seleccionado</p>
                              <p className="text-sm text-green-700">{selectedHotel.name}</p>
                              <p className="text-lg font-bold text-green-900">
                                {formatPrice(selectedHotel.price, currency)}/noche
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Información del viaje */}
                        <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                          <h4 className="font-semibold text-purple-900 mb-2">📅 Detalles del Viaje</h4>
                          <div className="text-sm text-purple-700 space-y-1">
                            <p>🛫 Origen: {searchParams.origin}</p>
                            <p>🛬 Destino: {searchParams.destination}</p>
                            <p>📅 Duración: {selectedHotel ? calculateDays() + ' noches' : 'Por definir'}</p>
                            <p>👥 Viajeros: {searchParams.travelers}</p>
                          </div>
                        </div>
                      </div>

                      {/* Calculadora */}
                      <div className="lg:col-span-2">
                        <BudgetCalculator
                          flightPrice={selectedFlight?.price || 0}
                          hotelPrice={selectedHotel?.price || 0}
                          currency={currency}
                          days={selectedHotel ? calculateDays() : 1}
                          travelers={Number(searchParams.travelers) || 1}
                          destination={searchParams.destination}
                          onBudgetUpdate={setTotalBudget}    
                           flights={[]}
                          hotels={[]}
                          searchData={{

                           
                          }}
                        />
                      </div>
                    </div>

                    {/* Actividades Recomendadas - AHORA DENTRO */}
                    <ActivitiesRecommendations 
                      destination={searchParams.destination}
                      travelerType={selectedType === 'Todos' ? 'NORMAL' : selectedType.toUpperCase()}
                      days={selectedHotel ? calculateDays() : 3}
                      budget={totalBudget}
                    />
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}