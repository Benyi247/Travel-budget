'use client'

import { useState } from 'react'

export interface Hotel {
  id: string
  name: string
  rating: number
  price: number
  currency: string
  image: string
  location: {
    city: string
    address: string
    latitude: number
    longitude: number
  }
  amenities: string[]
  description: string
  checkIn: string
  checkOut: string
  source?: string
}

interface UseHotelsReturn {
  hotels: Hotel[]
  loading: boolean
  error: string | null
  searchHotels: (params: HotelSearchParams) => Promise<void>
  source: string
  lastSearch: HotelSearchParams | null
}

export interface HotelSearchParams {
  city: string
  checkIn: string
  checkOut: string
  adults?: number
}

export function useHotels(): UseHotelsReturn {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [source, setSource] = useState<string>('none')
  const [lastSearch, setLastSearch] = useState<HotelSearchParams | null>(null)

  const searchHotels = async (params: HotelSearchParams) => {
    try {
      console.log('🏨 useHotels 2025: Iniciando búsqueda...', params)
      setLoading(true)
      setError(null)
      setLastSearch(params)
      
      const response = await fetch('/api/hotels/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      })

      console.log('🏨 Status respuesta:', response.status)
      const data = await response.json()
      console.log('🏨 Datos recibidos 2025:', data)

      if (data.success) {
        setHotels(data.hotels)
        setSource(data.source)
        console.log('🏨 Hoteles 2025 establecidos:', data.hotels.length)
        
        if (data.source.includes('mock')) {
          setError('⚠️ ' + data.message)
        }
      } else {
        setError(data.error || 'Error en búsqueda 2025')
        setHotels(data.hotels || [])
        setSource('error')
      }
    } catch (err) {
      console.error('🏨 Error 2025:', err)
      setError('❌ Error de conexión 2025')
      setHotels([])
      setSource('error')
    } finally {
      setLoading(false)
    }
  }

  return { hotels, loading, error, searchHotels, source, lastSearch }
}