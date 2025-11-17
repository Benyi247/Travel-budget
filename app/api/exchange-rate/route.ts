import { NextResponse } from 'next/server'

// Tasas de cambio de respaldo por si la API falla
const fallbackRates = {
  USD: 1,
  CLP: 950,
  EUR: 0.92,
  MXN: 17.5,
  ARS: 850,
  BRL: 5.2
}

export async function GET() {
  try {
    // API gratuita de tipo de cambio
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD', {
      next: { revalidate: 3600 } // Cache de 1 hora
    })

    if (!response.ok) {
      throw new Error('API no disponible')
    }

    const data = await response.json()

    // Convertir a nuestro formato
    const rates = {
      USD: 1,
      CLP: data.rates.CLP || fallbackRates.CLP,
      EUR: data.rates.EUR || fallbackRates.EUR,
      MXN: data.rates.MXN || fallbackRates.MXN,
      ARS: data.rates.ARS || fallbackRates.ARS,
      BRL: data.rates.BRL || fallbackRates.BRL
    }

    return NextResponse.json({
      success: true,
      rates,
      lastUpdated: new Date().toISOString(),
      source: 'exchangerate-api'
    })
  } catch (error) {
    // Fallback a tasas predefinidas
    console.log('Usando tasas de cambio de respaldo:', error)
    
    return NextResponse.json({
      success: false,
      rates: fallbackRates,
      lastUpdated: new Date().toISOString(),
      source: 'fallback',
      error: 'API no disponible, usando tasas predefinidas'
    })
  }
}