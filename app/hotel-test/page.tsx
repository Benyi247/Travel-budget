'use client'

import { useState } from 'react'
import { useHotels } from '../hooks/useHotels'

const popularCities = [
  { code: 'MIA', name: 'Miami, USA' },
  { code: 'BOG', name: 'Bogotá, Colombia' },
  { code: 'LIM', name: 'Lima, Perú' },
  { code: 'SCL', name: 'Santiago, Chile' },
  { code: 'MAD', name: 'Madrid, España' },
  { code: 'SYD', name: 'Sydney, Australia' }
]

// Fechas por defecto para 2025
const getDefaultDates = () => {
  return {
    checkIn: '2025-12-15',
    checkOut: '2025-12-18'
  }
}

export default function HotelTest() {
  const defaultDates = getDefaultDates()
  const [city, setCity] = useState('MIA')
  const [checkIn, setCheckIn] = useState(defaultDates.checkIn)
  const [checkOut, setCheckOut] = useState(defaultDates.checkOut)
  const [adults, setAdults] = useState(2)
  
  const { hotels, loading, error, searchHotels, source, lastSearch } = useHotels()

  const handleSearch = () => {
    console.log('🏨 2025: Iniciando búsqueda...')
    searchHotels({ city, checkIn, checkOut, adults })
  }

  const handlePopularCity = (cityCode: string) => {
    setCity(cityCode)
    searchHotels({ city: cityCode, checkIn, checkOut, adults })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">🏨 Buscador de Hoteles 2025</h1>
        <p className="text-gray-600 mb-8">Planifica tu viaje para el próximo año con datos actualizados</p>
        
        {/* Ciudades populares */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">🌆 Destinos Populares 2025:</h2>
          <div className="flex flex-wrap gap-3">
            {popularCities.map((cityItem) => (
              <button
                key={cityItem.code}
                onClick={() => handlePopularCity(cityItem.code)}
                disabled={loading}
                className="bg-white hover:bg-green-50 text-green-700 border border-green-300 px-6 py-3 rounded-xl font-medium disabled:opacity-50 transition-all duration-200 hover:shadow-md"
              >
                {cityItem.name}
              </button>
            ))}
          </div>
        </div>

        {/* Formulario de búsqueda */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/60 p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">🏙️ Ciudad (código)</label>
              <input 
                value={city}
                onChange={(e) => setCity(e.target.value.toUpperCase())}
                className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                placeholder="MIA, BOG, LIM..."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">📅 Check-in 2025</label>
              <input 
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min="2025-01-01"
                max="2025-12-31"
                className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">📅 Check-out 2025</label>
              <input 
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min="2025-01-01"
                max="2025-12-31"
                className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">👥 Adultos</label>
              <select 
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white"
              >
                {[1, 2, 3, 4].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'adulto' : 'adultos'}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button 
                onClick={handleSearch}
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin mr-2"></div>
                    Buscando 2025...
                  </div>
                ) : (
                  '🔍 Buscar Hoteles 2025'
                )}
              </button>
            </div>
          </div>

          {lastSearch && (
            <div className="text-center text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
              <strong>Búsqueda 2025:</strong> {lastSearch.city} • {lastSearch.checkIn} a {lastSearch.checkOut} • {lastSearch.adults} adultos
            </div>
          )}
        </div>

        {/* Estados y errores */}
        <div className="space-y-4 mb-8">
          {error && (
            <div className={`p-4 rounded-2xl border ${
              error.includes('❌') ? 'bg-red-50 border-red-200 text-red-700' : 
              'bg-yellow-50 border-yellow-200 text-yellow-700'
            }`}>
              <div className="flex items-center">
                <span className="text-lg mr-3">{error.includes('❌') ? '❌' : '⚠️'}</span>
                <span>{error}</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div>
                <strong>Fuente 2025:</strong> 
                <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold ${
                  source.includes('real') ? 'bg-green-100 text-green-800 border border-green-200' :
                  source.includes('mock') ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                  'bg-gray-100 text-gray-800 border border-gray-200'
                }`}>
                  {source} {source.includes('real') ? '🚀' : '🎭'}
                </span>
              </div>
              <div>
                <strong>Hoteles 2025:</strong> 
                <span className="ml-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold border border-blue-200">
                  {hotels.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200/60 group">
              <div className="relative overflow-hidden">
                <img 
                  src={hotel.image} 
                  alt={hotel.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-sm">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500 text-sm">⭐</span>
                    <span className="font-semibold text-gray-900">{hotel.rating.toFixed(1)}</span>
                  </div>
                </div>
                {hotel.source?.includes('real') && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    LIVE
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900 group-hover:text-green-600 transition-colors mb-2">
                  {hotel.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 flex items-center">
                  <span className="mr-2">📍</span>
                  {hotel.location.city} • {hotel.location.address}
                </p>
                
                <p className="text-gray-700 mb-5 leading-relaxed">
                  {hotel.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {hotel.amenities.map((amenity) => (
                    <span 
                      key={amenity}
                      className="bg-green-50 text-green-700 text-xs px-3 py-1.5 rounded-full font-medium border border-green-200"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-3xl font-bold text-green-600">${hotel.price}</p>
                    <p className="text-sm text-gray-600">por noche • {hotel.currency}</p>
                  </div>
                  <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                    Reservar 2025
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {hotels.length === 0 && !loading && (
          <div className="text-center py-16 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/60">
            <div className="text-8xl mb-6">🏨</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Busca hoteles para 2025
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
              Usa el formulario arriba para encontrar alojamientos para el próximo año.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}