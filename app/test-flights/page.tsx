'use client'

import { useState } from 'react'
import { useFlights } from '../hooks/useFlights'

// Rutas populares para probar
const popularRoutes = [
  { origin: 'SCL', destination: 'MIA', label: 'Santiago → Miami' },
  { origin: 'SCL', destination: 'BOG', label: 'Santiago → Bogotá' },
  { origin: 'SCL', destination: 'LIM', label: 'Santiago → Lima' },
  { origin: 'SCL', destination: 'EZE', label: 'Santiago → Buenos Aires' },
  { origin: 'SCL', destination: 'MAD', label: 'Santiago → Madrid' },
]

export default function TestFlights() {
  const [origin, setOrigin] = useState('SCL')
  const [destination, setDestination] = useState('MIA')
  const [date, setDate] = useState('2024-01-20')
  
  const { flights, loading, error, searchFlights, source, lastSearch } = useFlights()

  const handleSearch = () => {
    console.log('🔄 TestFlights: Botón clickeado, llamando searchFlights')
    searchFlights({ origin, destination, date })
  }

  const handlePopularRoute = (route: typeof popularRoutes[0]) => {
    setOrigin(route.origin)
    setDestination(route.destination)
    searchFlights({ origin: route.origin, destination: route.destination, date })
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🧪 Probar Búsqueda de Vuelos</h1>
      
      {/* Rutas populares */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">🌎 Rutas Populares para Probar:</h2>
        <div className="flex flex-wrap gap-2">
          {popularRoutes.map((route) => (
            <button
              key={`${route.origin}-${route.destination}`}
              onClick={() => handlePopularRoute(route)}
              disabled={loading}
              className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded-lg disabled:opacity-50 transition-colors"
            >
              {route.label}
            </button>
          ))}
        </div>
      </div>

      {/* Formulario de búsqueda */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">Origen (código):</label>
            <input 
              value={origin}
              onChange={(e) => setOrigin(e.target.value.toUpperCase())}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ej: SCL"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Destino (código):</label>
            <input 
              value={destination}
              onChange={(e) => setDestination(e.target.value.toUpperCase())}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ej: MIA"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Fecha:</label>
            <input 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-end">
            <button 
              onClick={handleSearch}
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold disabled:bg-gray-400 transition-colors"
            >
              {loading ? '🔄 Buscando...' : '🔍 Buscar Vuelos'}
            </button>
          </div>
        </div>

        {/* Información de la búsqueda */}
        {lastSearch && (
          <div className="text-sm text-gray-600">
            Búsqueda: {lastSearch.origin} → {lastSearch.destination} • {lastSearch.date}
          </div>
        )}
      </div>

      {/* Estados y errores */}
      <div className="space-y-4 mb-6">
        {error && (
          <div className={`p-4 rounded-lg border ${
            error.includes('❌') ? 'bg-red-100 border-red-400 text-red-700' : 
            error.includes('⚠️') ? 'bg-yellow-100 border-yellow-400 text-yellow-700' : 
            'bg-blue-100 border-blue-400 text-blue-700'
          }`}>
            <div className="flex items-center">
              <span className="text-lg mr-2">
                {error.includes('❌') ? '❌' : error.includes('⚠️') ? '⚠️' : 'ℹ️'}
              </span>
              <span>{error}</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <div>
            <strong>Fuente de datos:</strong> 
            <span className={`ml-2 px-2 py-1 rounded ${
              source === 'aviationstack' ? 'bg-green-100 text-green-800' :
              source === 'airlabs' ? 'bg-blue-100 text-blue-800' :
              source === 'mock' ? 'bg-yellow-100 text-yellow-800' :
              source === 'mock-fallback' ? 'bg-orange-100 text-orange-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {source}
              {source.includes('mock') && ' 🎭'}
            </span>
          </div>
          <div>
            <strong>Vuelos encontrados:</strong> {flights.length}
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">✈️ Vuelos Encontrados</h2>
        
        {flights.length === 0 && !loading && (
          <div className="text-center py-8 text-gray-500">
            No se encontraron vuelos. Prueba con otra ruta o fecha.
          </div>
        )}
        
        {flights.map((flight) => (
          <div key={flight.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">✈️</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{flight.airline}</h3>
                    <p className="text-sm text-gray-600">{flight.flightNumber} • {flight.aircraft}</p>
                  </div>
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
              
              <div className="text-right ml-4">
                <p className="text-2xl font-bold text-green-600">${flight.price}</p>
                <p className="text-sm text-gray-600">{flight.currency}</p>
                <button className="mt-2 bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors">
                  Seleccionar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Información de debug para ti */}
      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <h3 className="font-semibold mb-2">🐛 Información para Debug:</h3>
        <div className="text-sm space-y-1">
          <p><strong>Origen:</strong> {origin}</p>
          <p><strong>Destino:</strong> {destination}</p>
          <p><strong>Fecha:</strong> {date}</p>
          <p><strong>Fuente:</strong> {source}</p>
          <p><strong>Error:</strong> {error || 'Ninguno'}</p>
        </div>
      </div>
    </div>
  )
}