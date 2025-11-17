import { NextResponse } from 'next/server'

function transformYelpData(yelpData: any, city: string) {
  if (!yelpData.businesses || !Array.isArray(yelpData.businesses)) {
    return []
  }

  return yelpData.businesses.map((business: any, index: number) => ({
    id: `yelp-${business.id || index}`,
    name: business.name || 'Hotel sin nombre',
    price: business.price || '$$',
    rating: business.rating || 4.0,
    reviewCount: business.review_count || 0,
    location: {
      address: business.location?.address1 || 'Dirección no disponible',
      city: business.location?.city || city,
      country: business.location?.country || 'MX'
    },
    image: business.image_url || '/hotel-placeholder.jpg',
    photos: business.photos || [],
    coordinates: business.coordinates ? {
      lat: business.coordinates.latitude,
      lng: business.coordinates.longitude
    } : undefined,
    url: business.url || `https://yelp.com/biz/${business.alias}`,
    phone: business.phone || '',
    distance: business.distance || 0,
    source: 'yelp'
  }))
}
// ... (keep your existing cityMapping and mockHotels)

async function searchYelpHotels(city: string) {
  const cityMapping: { [key: string]: string } = {
  'mexico': 'Mexico City',
  'cdmx': 'Mexico City', 
  'bogota': 'Bogota',
  'medellin': 'Medellin',
  'buenosaires': 'Buenos Aires',
  'santiago': 'Santiago',
  'lima': 'Lima',
  'quito': 'Quito',
  'madrid': 'Madrid',
  'barcelona': 'Barcelona'
  // Agrega más según necesites
}
  try {
    console.log('🔍 Buscando en Yelp API...')

    const cityName = cityMapping[city] || city
    
    // URL MEJORADA para más resultados
    const url = `https://api.yelp.com/v3/businesses/search?location=${encodeURIComponent(cityName)}&categories=hotels,hotelstravel&sort_by=best_match&limit=20&radius=40000`
    
    console.log('🌐 URL Yelp mejorada:', url)

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${process.env.YELP_API_KEY}`,
        'Accept': 'application/json'
      }
    })

    console.log('📡 Status Yelp:', response.status)
    
    if (!response.ok) {
      console.error('❌ Error Yelp:', response.statusText)
      return null
    }

    const data = await response.json()
    console.log('✅ Yelp response - businesses:', data.businesses?.length || 0)
    
    return data
  } catch (error) {
    console.error('💥 Yelp API error:', error)
    return null
  }
}

// Función para generar hoteles mock extendidos
function generateExtendedMockHotels(city: string, count: number) {
  const hotelChains = [
    'Hilton', 'Marriott', 'Hyatt', 'Sheraton', 'Holiday Inn',
    'Best Western', 'InterContinental', 'Radisson', 'Wyndham',
    'Four Seasons', 'Ritz-Carlton', 'W Hotels', 'Westin'
  ]
  
  const locations = [
    'City Center', 'Downtown', 'Business District', 'Airport Area',
    'Shopping District', 'Historic Center', 'Waterfront', 'Suburban'
  ]
  
  return Array.from({ length: count }, (_, index) => {
    const chain = hotelChains[Math.floor(Math.random() * hotelChains.length)]
    const location = locations[Math.floor(Math.random() * locations.length)]
    const price = 80 + Math.floor(Math.random() * 400)
    const rating = 3.5 + Math.random() * 1.5
    
    return {
      id: `mock-extended-${city}-${index}-${Date.now()}`,
      name: `${chain} ${city} ${location}`,
      rating: Math.round(rating * 10) / 10,
      price: price,
      currency: 'USD',
      image: `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&v=${index}`,
      location: {
        city: city,
        address: `${Math.floor(Math.random() * 1000)} ${location} Street, ${city}`,
        latitude: 0,
        longitude: 0
      },
      amenities: ['wifi', 'pool', 'gym', 'breakfast', 'parking', 'spa', 'restaurant']
        .slice(0, 3 + Math.floor(Math.random() * 3)),
      description: `${chain} offers comfortable accommodation in the ${location.toLowerCase()} of ${city}. Perfect for business and leisure travelers.`,
      checkIn: '15:00',
      checkOut: '11:00',
      source: 'mock-extended'
    }
  })
}

export async function POST(request: Request) {
  try {
    console.log('\n=== 🏨 BÚSQUEDA EXTENDIDA ===')
    
    const { city, checkIn, checkOut, adults } = await request.json()
    console.log('🎯 Search for:', { city, checkIn, checkOut, adults })

    let hotels = []
    let source = 'yelp-real'
    let message = ''

    if (process.env.YELP_API_KEY) {
      console.log('🎯 Llamando a Yelp API...')
      const yelpData = await searchYelpHotels(city)
      
      if (yelpData && yelpData.businesses && yelpData.businesses.length > 0) {
        const realHotels = transformYelpData(yelpData, city)
        console.log('✅ Yelp éxito:', realHotels.length, 'hoteles reales')
        
        // Combinar con mock extendidos para tener mínimo 12 resultados
        const totalNeeded = 12
        const mockCount = Math.max(0, totalNeeded - realHotels.length)
        
        if (mockCount > 0) {
          const mockHotels = generateExtendedMockHotels(city, mockCount)
          hotels = [...realHotels, ...mockHotels]
          source = 'yelp-mixed'
          message = `${realHotels.length} hoteles reales + ${mockCount} recomendados`
        } else {
          hotels = realHotels.slice(0, totalNeeded)
          message = `${hotels.length} hoteles reales encontrados`
        }
      } else {
        console.log('🔄 Yelp sin resultados, usando mock extendidos')
        hotels = generateExtendedMockHotels(city, 15)
        source = 'mock-extended'
        message = '15 hoteles recomendados encontrados'
      }
    } else {
      console.log('❌ Sin API key, usando mock extendidos')
      hotels = generateExtendedMockHotels(city, 15)
      source = 'mock-extended'
      message = '15 hoteles de demostración'
    }

    console.log('📤 Enviando:', hotels.length, 'hoteles - Fuente:', source)
    console.log('=== 🏁 COMPLETADO ===\n')

    return NextResponse.json({
      success: true,
      hotels: hotels,
      source: source,
      count: hotels.length,
      search: { city, checkIn, checkOut, adults },
      message: message
    })

  } catch (error) {
    console.error('💥 ERROR:', error)
    
    const { city } = await request.json().then(data => data).catch(() => ({ city: 'MIA' }))
    const hotels = generateExtendedMockHotels(city, 12)
    
    return NextResponse.json({
      success: false,
      hotels: hotels,
      source: 'error-fallback',
      error: 'Error temporal',
      message: '12 hoteles recomendados'
    })
  }
}