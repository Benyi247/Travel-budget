'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchBar() {
  const router = useRouter()
  const [searchParams, setSearchParams] = useState({
    origin: 'SCL',
    destination: 'MIA',
    date: '2024-12-15',
    travelers: 2
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Construir URL de búsqueda
    const params = new URLSearchParams({
      origin: searchParams.origin,
      destination: searchParams.destination,
      date: searchParams.date,
      travelers: searchParams.travelers.toString(),
      travelerType: 'NORMAL'
    })

    router.push(`/search/results?${params.toString()}`)
  }

  const handleChange = (field: string, value: string) => {
    setSearchParams(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const popularDestinations = [
    { code: 'MIA', name: 'Miami' },
    { code: 'BOG', name: 'Bogotá' },
    { code: 'LIM', name: 'Lima' },
    { code: 'MAD', name: 'Madrid' }
  ]

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Search Card */}
      <div className="bg-white rounded-2xl shadow-2xl p-2 border border-gray-100">
        <form onSubmit={handleSearch}>
          <div className="flex flex-col md:flex-row gap-2">
            {/* Origen */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2 px-1">
                🛫 Origen
              </label>
              <div className="relative">
                <input 
                  type="text"
                  value={searchParams.origin}
                  onChange={(e) => handleChange('origin', e.target.value.toUpperCase())}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Ej: SCL"
                  maxLength={3}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="text-gray-400">🏙️</span>
                </div>
              </div>
            </div>

            {/* Destino */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2 px-1">
                🛬 Destino
              </label>
              <div className="relative">
                <select
                  value={searchParams.destination}
                  onChange={(e) => handleChange('destination', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
                >
                  {popularDestinations.map(dest => (
                    <option key={dest.code} value={dest.code}>
                      {dest.code} - {dest.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="text-gray-400">🌎</span>
                </div>
              </div>
            </div>

            {/* Fecha */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2 px-1">
                📅 Fecha
              </label>
              <div className="relative">
                <input 
                  type="date"
                  value={searchParams.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            {/* Viajeros */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2 px-1">
                👥 Viajeros
              </label>
              <div className="relative">
                <select
                  value={searchParams.travelers}
                  onChange={(e) => handleChange('travelers', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'viajero' : 'viajeros'}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="text-gray-400">👥</span>
                </div>
              </div>
            </div>

            {/* Botón de búsqueda */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full md:w-auto bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 min-h-[52px] flex items-center justify-center whitespace-nowrap"
              >
                <span className="mr-2">🔍</span>
                Buscar Viajes
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Quick Destinations */}
      <div className="flex flex-wrap gap-3 justify-center mt-6">
        {popularDestinations.map(dest => (
          <button
            key={dest.code}
            onClick={() => handleChange('destination', dest.code)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              searchParams.destination === dest.code
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {dest.name}
          </button>
        ))}
      </div>
    </div>
  )
}