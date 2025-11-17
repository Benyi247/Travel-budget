'use client'

import { useState } from 'react'
import { useHotels } from '../hooks/useHotels'

const popularCities = [
  { code: 'MIA', name: 'Miami, USA' },
  { code: 'BOG', name: 'Bogotá, Colombia' },
  { code: 'LIM', name: 'Lima, Perú' },
  { code: 'SCL', name: 'Santiago, Chile' },
  { code: 'MAD', name: 'Madrid, España' },
]

export default function TestHotels() {
  const [city, setCity] = useState('MIA')
  const [checkIn, setCheckIn] = useState('2024-01-20')
  const [checkOut, setCheckOut] = useState('2024-01-25')
  const [adults, setAdults] = useState(2)
  
  const { hotels, loading, error, searchHotels, source, lastSearch } = useHotels()

  const handleSearch = () => {
    console.log('🏨 TestHotels: Buscando hoteles...')
    searchHotels({ city, checkIn, checkOut, adults })
  }

  const handlePopularCity = (cityCode: string) => {
    setCity(cityCode)
    searchHotels({ city: cityCode, checkIn, checkOut, adults })
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🏨 Probar Búsqueda de Hoteles</h1>
      
      {/* Ciudades populares */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">🌆 Ciudades Populares:</h2>
        <div className="flex flex-wrap gap-2">
          {popularCities.map((cityItem) => (
            <button
              key={cityItem.code}
              onClick={() => handlePopularCity(cityItem.code)}
              disabled={loading}
              className="bg-green-100 hover:bg-green-200 text-green-800 px-4 py-2 rounded-lg disabled:opacity-50 transition-colors"
            >
              {cityItem.name}
            </button>
          ))}
        </div>
      </div>

      {/* Formulario de búsqueda */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">Ciudad (código):</label>
            <input 
              value={city}
              onChange={(e) => setCity(e.target.value.toUpperCase())}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Ej: MIA"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Check-in:</label>
            <input 
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Check-out:</label>
            <input 
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Adultos:</label>
            <select 
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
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
              className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded font-semibold disabled:bg-gray-400 transition-colors"
            >
              {loading ? '🔄 Buscando...' : '🔍 Buscar Hoteles'}
            </button>
          </div>
        </div>

        {/* Información de la búsqueda */}
        {lastSearch && (
          <div className="text-sm text-gray-600">
            Búsqueda: {lastSearch.city} • {lastSearch.checkIn} a {lastSearch.checkOut} • {lastSearch.adults} adultos
          </div>
        )}
      </div>

      {/* Estados y errores */}
      <div className="space-y-4 mb-6">
        {error && (
          <div className={`p-4 rounded-lg border ${
            error.includes('❌') ? 'bg-red-100 border-red-400 text-red-700' : 
            'bg-yellow-100 border-yellow-400 text-yellow-700'
          }`}>
            {error}
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <div>
            <strong>Fuente de datos:</strong> 
            <span className={`ml-2 px-2 py-1 rounded ${
              source === 'booking' ? 'bg-green-100 text-green-800' :
              source === 'amadeus' ? 'bg-blue-100 text-blue-800' :
              source === 'mock' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {source}
            </span>
          </div>
          <div>
            <strong>Hoteles encontrados:</strong> {hotels.length}
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div key={hotel.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <img 
              src={hotel.image} 
              alt={hotel.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{hotel.name}</h3>
                <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  ⭐ {hotel.rating.toFixed(1)}
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-3">{hotel.location.city} • {hotel.location.address}</p>
              
              <p className="text-sm text-gray-700 mb-3 line-clamp-2">{hotel.description}</p>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {hotel.amenities.slice(0, 3).map((amenity) => (
                  <span key={amenity} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                    {amenity}
                  </span>
                ))}
                {hotel.amenities.length > 3 && (
                  <span className="text-gray-500 text-xs">+{hotel.amenities.length - 3} más</span>
                )}
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-2xl font-bold text-green-600">${hotel.price}</p>
                  <p className="text-sm text-gray-600">por noche</p>
                </div>
                <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors">
                  Reservar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {hotels.length === 0 && !loading && (
        <div className="text-center py-8 text-gray-500">
          No se encontraron hoteles. Prueba con otra ciudad o fechas.
        </div>
      )}
    </div>
  )
}