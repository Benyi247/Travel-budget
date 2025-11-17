// app/hooks/useExchangeRates.ts - DEBERÍA ser así:
'use client'

import { useState, useEffect } from 'react'

export interface ExchangeRates {
  USD: number
  EUR: number
  CLP: number
  MXN: number
  ARS: number
  BRL: number
  [key: string]: number
}

export function useExchangeRates() {
  const [rates, setRates] = useState<ExchangeRates>({
    USD: 1,
    EUR: 0.92,
    CLP: 950,
    MXN: 17.5,
    ARS: 850,
    BRL: 5.2
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string>('')
  const [source, setSource] = useState<string>('fallback')

  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch('/api/exchange-rate')
        
        if (!response.ok) throw new Error('Error fetching exchange rates')
        
        const data = await response.json()
        
        if (data.success) {
          setRates(data.rates)
          setLastUpdated(data.lastUpdated)
          setSource(data.source)
        }
      } catch (err) {
        setError('Error cargando tasas en tiempo real')
        setSource('fallback')
      } finally {
        setLoading(false)
      }
    }

    fetchExchangeRates()
    const interval = setInterval(fetchExchangeRates, 3600000)
    return () => clearInterval(interval)
  }, [])

  return { rates, loading, error, lastUpdated, source }
}