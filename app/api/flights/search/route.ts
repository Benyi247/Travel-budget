import { NextResponse } from 'next/server'

// Datos mock como fallback
const mockFlights = [
  {
    id: '1',
    airline: 'LATAM Airlines',
    flightNumber: 'LA801',
    departure: {
      airport: 'SCL',
      city: 'Santiago',
      time: '08:00',
      date: '2024-01-20'
    },
    arrival: {
      airport: 'MIA',
      city: 'Miami',
      time: '14:30', 
      date: '2024-01-20'
    },
    duration: '8h 30m',
    price: 450,
    currency: 'USD',
    stops: 0,
    aircraft: 'Boeing 787',
    airlineLogo: '/airlines/latam.png'
  }
]

// Obtener token de Amadeus
async function getAmadeusToken() {
  try {
    console.log('🔑 Obteniendo token de Amadeus...')
    
    const response = await fetch('https://test.api.amadeus.com/v1/security/oauth2/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `grant_type=client_credentials&client_id=${process.env.AMADEUS_API_KEY}&client_secret=${process.env.AMADEUS_API_SECRET}`
    })

    if (!response.ok) {
      throw new Error(`Error getting token: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ Token de Amadeus obtenido')
    return data.access_token
  } catch (error) {
    console.error('❌ Error obteniendo token:', error)
    throw error
  }
}

// Buscar vuelos en Amadeus
async function searchAmadeusFlights(origin: string, destination: string, date: string, travelers: number = 1) {
  try {
    const token = await getAmadeusToken()
    
    console.log('🔍 Buscando vuelos en Amadeus...')
    const url = `https://test.api.amadeus.com/v2/shopping/flight-offers?originLocationCode=${origin}&destinationLocationCode=${destination}&departureDate=${date}&adults=${travelers}&currencyCode=USD&max=10`
    
    console.log('🌐 URL de Amadeus:', url)
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })

    console.log('📡 Status de Amadeus:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Error de Amadeus:', errorText)
      throw new Error(`Amadeus API error: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ Datos recibidos de Amadeus:', data.data?.length || 0, 'vuelos')
    
    return data
  } catch (error) {
    console.error('❌ Error en búsqueda Amadeus:', error)
    throw error
  }
}

// Transformar datos de Amadeus a nuestro formato
function transformAmadeusData(amadeusData: any, origin: string, destination: string) {
  if (!amadeusData.data || amadeusData.data.length === 0) {
    return []
  }

  console.log('🔄 Transformando datos de Amadeus...')
  
  return amadeusData.data.map((offer: any, index: number) => {
    const itinerary = offer.itineraries[0]
    const segment = itinerary.segments[0]
    const price = offer.price
    
    // Calcular duración
    const departureTime = new Date(segment.departure.at)
    const arrivalTime = new Date(segment.arrival.at)
    const durationMs = arrivalTime.getTime() - departureTime.getTime()
    const hours = Math.floor(durationMs / (1000 * 60 * 60))
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60))
    
    return {
      id: offer.id || `amadeus-${index}-${Date.now()}`,
      airline: segment.carrierCode || 'Unknown Airline',
      flightNumber: segment.number || `FL${index}`,
      departure: {
        airport: segment.departure.iataCode || origin,
        city: getCityName(segment.departure.iataCode) || 'Unknown',
        time: departureTime.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
        date: segment.departure.at.split('T')[0]
      },
      arrival: {
        airport: segment.arrival.iataCode || destination,
        city: getCityName(segment.arrival.iataCode) || 'Unknown',
        time: arrivalTime.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
        date: segment.arrival.at.split('T')[0]
      },
      duration: `${hours}h ${minutes}m`,
      price: Math.round(parseFloat(price.total) || 300),
      currency: price.currency || 'USD',
      stops: itinerary.segments.length - 1,
      aircraft: segment.aircraft?.code || 'Unknown',
      airlineLogo: `/airlines/${segment.carrierCode?.toLowerCase()}.png` || '/airlines/default.png'
    }
  })
}

// Helper para nombres de ciudades
function getCityName(airportCode: string) {
  const cities: {[key: string]: string} = {
    'SCL': 'Santiago', 'MIA': 'Miami', 'BOG': 'Bogotá', 'LIM': 'Lima',
    'EZE': 'Buenos Aires', 'MAD': 'Madrid', 'CDG': 'Paris', 'JFK': 'New York',
    'LAX': 'Los Angeles', 'GRU': 'São Paulo', 'MEX': 'México City'
  }
  return cities[airportCode] || airportCode
}

export async function POST(request: Request) {
  try {
    console.log('=== 🚀 INICIANDO BÚSQUEDA CON AMADEUS ===')
    
    const { origin, destination, date, travelers } = await request.json()
    console.log('📋 Parámetros:', { origin, destination, date, travelers })

    // Validar parámetros
    if (!origin || !destination || !date) {
      return NextResponse.json(
        { error: 'Faltan parámetros: origin, destination, date' },
        { status: 400 }
      )
    }

    // Verificar credenciales de Amadeus
    if (!process.env.AMADEUS_API_KEY || !process.env.AMADEUS_API_SECRET) {
      console.log('❌ Credenciales de Amadeus no configuradas')
      return NextResponse.json({
        success: true,
        flights: mockFlights,
        source: 'mock',
        message: 'Credenciales de Amadeus no configuradas'
      })
    }

    // Intentar búsqueda con Amadeus
    console.log('🎯 Intentando búsqueda con Amadeus...')
    const amadeusData = await searchAmadeusFlights(origin, destination, date, travelers)
    
    let flights = []
    let source = 'amadeus'

    if (amadeusData.data && amadeusData.data.length > 0) {
      flights = transformAmadeusData(amadeusData, origin, destination)
      console.log(`✅ ${flights.length} vuelos transformados de Amadeus`)
    } else {
      console.log('ℹ️ Amadeus no devolvió resultados, usando datos mock')
      flights = mockFlights
      source = 'mock-fallback'
    }

    // Limitar resultados
    const limitedFlights = flights.slice(0, 5)
    
    console.log('🎉 Enviando respuesta con:', limitedFlights.length, 'vuelos')
    console.log('=== 🏁 BÚSQUEDA COMPLETADA ===')

    return NextResponse.json({
      success: true,
      flights: limitedFlights,
      source: source,
      count: limitedFlights.length,
      search: { origin, destination, date, travelers },
      message: source === 'amadeus' ? 'Datos reales de Amadeus' : 'Datos de demostración'
    })

  } catch (error) {
    console.error('💥 ERROR en búsqueda:', error)
    
    // Fallback a datos mock en caso de error
    return NextResponse.json({
      success: false,
      flights: mockFlights,
      source: 'mock-fallback',
      error: error instanceof Error ? error.message : 'Error desconocido',
      message: 'Error en API Amadeus, usando datos de demostración'
    })
  }
}