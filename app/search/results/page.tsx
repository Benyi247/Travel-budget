'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useFlights } from '../../hooks/useFlights'
import { useHotels } from '../../hooks/useHotels'
import Link from 'next/link'

export default function ResultsPage() {
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [results, setResults] = useState({
    flights: [],
    hotels: [],
    packages: []
  })

  // Parámetros de búsqueda
  const searchData = {
    origin: searchParams.get('origin') || '',
    destination: searchParams.get('destination') || '',
    departure: searchParams.get('departure') || '',
    return: searchParams.get('return') || '',
    travelers: parseInt(searchParams.get('travelers') || '1'),
    travelerType: searchParams.get('travelerType') || 'NORMAL'
  }

  useEffect(() => {
  const fetchResults = async () => {
    setLoading(true)
    try {
      // Convertir searchData a formato compatible con URLSearchParams
      const flightParams = new URLSearchParams({
        origin: searchData.origin,
        destination: searchData.destination,
        departure: searchData.departure,
        return: searchData.return || '',
        travelers: searchData.travelers.toString(), // ← Convertir a string
        travelerType: searchData.travelerType
      })

      const hotelParams = new URLSearchParams({
        destination: searchData.destination,
        travelerType: searchData.travelerType,
        travelers: searchData.travelers.toString() // ← Convertir a string
      })

      // Buscar vuelos y hoteles en paralelo - CORREGIDO
      const [flightsData, hotelsData] = await Promise.all([
        fetch(`/api/flights?${flightParams}`).then(res => res.json()),
        fetch(`/api/hotels?${hotelParams}`).then(res => res.json())
      ])

      setResults({
        flights: flightsData.flights || [],
        hotels: hotelsData.hotels || [],
        packages: []
      })
    } catch (error) {
      console.error('Error fetching results:', error)
    } finally {
      setLoading(false)
    }
  }

  fetchResults()
}, [searchParams])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Buscando las mejores opciones...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link href="/search" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
            ← Volver a búsqueda
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Resultados para {searchData.origin} → {searchData.destination}
          </h1>
          <p className="text-gray-600 mt-2">
            {searchData.departure} {searchData.return && `- ${searchData.return}`} • {searchData.travelers} viajero(s)
          </p>
        </div>

        {/* Resultados */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Vuelos */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Vuelos</h2>
            <div className="space-y-4">
              {results.flights.length > 0 ? (
                results.flights.map((flight: any) => (
                  <div key={flight.id} className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{flight.airline}</h3>
                        <p className="text-gray-600">{flight.origin} → {flight.destination}</p>
                        <p className="text-sm text-gray-500">{flight.departureTime} - {flight.arrivalTime}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">${flight.price}</p>
                        <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                          Seleccionar
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                  <p className="text-gray-500">No se encontraron vuelos</p>
                </div>
              )}
            </div>
          </div>

          {/* Hoteles */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Hoteles</h2>
            <div className="space-y-4">
              {results.hotels.length > 0 ? (
                results.hotels.map((hotel: any) => (
                  <div key={hotel.id} className="bg-white rounded-lg shadow-md p-4">
                    <img 
                      src={hotel.image} 
                      alt={hotel.name}
                      className="w-full h-32 object-cover rounded-md mb-3"
                    />
                    <h3 className="font-semibold text-lg mb-1">{hotel.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{hotel.location}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-yellow-500">⭐ {hotel.rating}</span>
                        <span className="text-gray-500 ml-2">{hotel.reviews} reviews</span>
                      </div>
                      <p className="text-lg font-bold text-green-600">${hotel.price}/noche</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                  <p className="text-gray-500">No se encontraron hoteles</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}