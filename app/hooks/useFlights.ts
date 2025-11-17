'use client'

import { useState } from 'react'

export interface Flight {
  id: string
  airline: string
  flightNumber: string
  departure: {
    airport: string
    city: string
    time: string
    date: string
  }
  arrival: {
    airport: string
    city: string
    time: string
    date: string
  }
  duration: string
  price: number
  currency: string
  stops: number
  aircraft: string
  airlineLogo: string
}

interface UseFlightsReturn {
  flights: Flight[]
  loading: boolean
  error: string | null
  searchFlights: (params: SearchParams) => Promise<void>
  source: string
  lastSearch: SearchParams | null
}

interface SearchParams {
  origin: string
  destination: string
  date: string
  travelers?: number
}

export function useFlights(): UseFlightsReturn {
  const [flights, setFlights] = useState<Flight[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [source, setSource] = useState<string>('none')
  const [lastSearch, setLastSearch] = useState<SearchParams | null>(null)

  const searchFlights = async (params: SearchParams) => {
    try {
      console.log('🔍 useFlights: Iniciando búsqueda con params:', params)
      setLoading(true)
      setError(null)
      setLastSearch(params)
      
      const response = await fetch('/api/flights/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      })

      console.log('🔍 useFlights: Response status:', response.status)
      const data = await response.json()
      console.log('🔍 useFlights: Data recibida:', data)

      if (data.success) {
        setFlights(data.flights)
        setSource(data.source)
        console.log('🔍 useFlights: Vuelos establecidos:', data.flights.length)
        
        if (data.source === 'mock' || data.source === 'mock-fallback') {
          setError('⚠️ Usando datos de demostración - API no disponible')
        }
      } else {
        const errorMsg = data.error || 'Error buscando vuelos'
        setError(errorMsg)
        setFlights(data.flights || [])
        setSource(data.source || 'error')
        console.log('🔍 useFlights: Error:', errorMsg)
      }
    } catch (err) {
      console.error('🔍 useFlights: Error catch:', err)
      const errorMsg = err instanceof Error ? err.message : 'No se pudieron cargar los vuelos'
      setError(`❌ Error: ${errorMsg}`)
      setFlights([])
      setSource('error')
    } finally {
      setLoading(false)
      console.log('🔍 useFlights: Búsqueda completada')
    }
  }

  return { flights, loading, error, searchFlights, source, lastSearch }
}