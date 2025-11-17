import { NextResponse } from 'next/server'

// Mapeo de códigos de aeropuerto a coordenadas geográficas
const destinationCoordinates: { [key: string]: { lat: number; lon: number; city: string } } = {
  'MIA': { lat: 25.7617, lon: -80.1918, city: 'Miami' },
  'SCL': { lat: -33.4489, lon: -70.6693, city: 'Santiago' },
  'BOG': { lat: 4.7110, lon: -74.0721, city: 'Bogotá' },
  'LIM': { lat: -12.0464, lon: -77.0428, city: 'Lima' },
  'MAD': { lat: 40.4168, lon: -3.7038, city: 'Madrid' },
  'CDG': { lat: 48.8566, lon: 2.3522, city: 'Paris' },
  'JFK': { lat: 40.6413, lon: -73.7781, city: 'New York' },
  'LAX': { lat: 34.0522, lon: -118.2437, city: 'Los Angeles' },
  'HND': { lat: 35.6762, lon: 139.6503, city: 'Tokyo' },
  'DPS': { lat: -8.4095, lon: 115.1889, city: 'Bali' }
}

// Categorías de actividades por tipo de viajero
const activityCategories: { [key: string]: string[] } = {
  'ECONOMIC': ['museum', 'viewpoint', 'park', 'beach', 'historic'],
  'NORMAL': ['museum', 'restaurant', 'shopping', 'park', 'beach'],
  'LUXURY': ['luxury', 'gourmet', 'spa', 'gallery', 'theater'],
  'FAMILY': ['zoo', 'aquarium', 'amusement', 'park', 'museum'],
  'COUPLE': ['romantic', 'viewpoint', 'restaurant', 'spa', 'gallery']
}

// Mapeo de categorías a emojis y tipos
const categoryDetails: { [key: string]: { emoji: string; type: string } } = {
  'museum': { emoji: '🏛️', type: 'Cultural' },
  'viewpoint': { emoji: '🌅', type: 'Panorámico' },
  'park': { emoji: '🌳', type: 'Naturaleza' },
  'beach': { emoji: '🏖️', type: 'Playa' },
  'historic': { emoji: '🏰', type: 'Histórico' },
  'restaurant': { emoji: '🍽️', type: 'Gastronomía' },
  'shopping': { emoji: '🛍️', type: 'Compras' },
  'luxury': { emoji: '⭐', type: 'Lujo' },
  'gourmet': { emoji: '👨‍🍳', type: 'Gourmet' },
  'spa': { emoji: '💆‍♀️', type: 'Bienestar' },
  'gallery': { emoji: '🖼️', type: 'Arte' },
  'theater': { emoji: '🎭', type: 'Espectáculos' },
  'zoo': { emoji: '🐾', type: 'Familiar' },
  'aquarium': { emoji: '🐠', type: 'Familiar' },
  'amusement': { emoji: '🎢', type: 'Diversión' },
  'romantic': { emoji: '💑', type: 'Romántico' }
}

// Datos mock de respaldo por si la API falla
const mockActivities: { [key: string]: any[] } = {
  'MIA': [
    { name: 'South Beach', type: 'playa', price: 0, duration: '2-3 horas', emoji: '🏖️' },
    { name: 'Little Havana Tour', type: 'cultura', price: 0, duration: '2 horas', emoji: '🎵' },
    { name: 'Wynwood Walls', type: 'arte', price: 12, duration: '1.5 horas', emoji: '🎨' },
    { name: 'Vizcaya Museum', type: 'historia', price: 22, duration: '2 horas', emoji: '🏰' },
    { name: 'Bayside Marketplace', type: 'compras', price: 50, duration: '3 horas', emoji: '🛍️' },
    { name: 'Miami Seaquarium', type: 'familiar', price: 45, duration: '4 horas', emoji: '🐬' }
  ],
  'SCL': [
    { name: 'Cerro San Cristóbal', type: 'naturaleza', price: 0, duration: '3 horas', emoji: '⛰️' },
    { name: 'Museo de Bellas Artes', type: 'cultura', price: 8, duration: '2 horas', emoji: '🖼️' },
    { name: 'Mercado Central', type: 'gastronomía', price: 25, duration: '2 horas', emoji: '🍣' },
    { name: 'Barrio Lastarria', type: 'cultural', price: 15, duration: '2 horas', emoji: '🎭' },
    { name: 'Viña Cousiño Macul', type: 'tour', price: 20, duration: '3 horas', emoji: '🍷' }
  ]
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const destination = searchParams.get('destination') || 'MIA'
    const travelerType = searchParams.get('travelerType') || 'NORMAL'

    console.log('🎯 Buscando actividades para:', { destination, travelerType })

    const coords = destinationCoordinates[destination]
    
    if (!coords) {
      return NextResponse.json({
        success: false,
        activities: mockActivities[destination] || mockActivities.MIA,
        message: 'Destino no encontrado, usando datos de demostración'
      })
    }

    // Obtener actividades de OpenTripMap API
    const categories = activityCategories[travelerType] || activityCategories.NORMAL
    let apiActivities: any[] = []

    // Intentar con cada categoría
    for (const category of categories.slice(0, 3)) {
      try {
        const radius = 20000 // 20km radius
        const url = `https://api.opentripmap.com/0.1/en/places/radius?radius=${radius}&lon=${coords.lon}&lat=${coords.lat}&kinds=${category}&format=json&limit=5`
        
        console.log('🌐 Llamando a OpenTripMap:', url)
        
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          }
        })

        if (response.ok) {
          const data = await response.json()
          console.log(`✅ ${category}: ${data.length} resultados`)
          
          // Transformar datos
          const transformed = data.map((place: any) => {
            const categoryDetail = categoryDetails[category] || { emoji: '📍', type: 'Actividad' }
            const price = category === 'museum' || category === 'historic' ? 
              Math.floor(Math.random() * 20) + 5 : 
              category === 'restaurant' ? Math.floor(Math.random() * 50) + 15 : 0
            
            return {
              name: place.name || `Atracción en ${coords.city}`,
              type: categoryDetail.type,
              price: price,
              duration: `${Math.floor(Math.random() * 3) + 1} horas`,
              emoji: categoryDetail.emoji,
              rating: (Math.random() * 2 + 3).toFixed(1), // 3-5 stars
              address: place.point?.name || coords.city,
              source: 'opentripmap'
            }
          })
          
          apiActivities = [...apiActivities, ...transformed]
        }
      } catch (error) {
        console.log(`❌ Error en categoría ${category}:`, error)
      }
    }

    // Si no hay datos de la API, usar mock data
    let finalActivities = apiActivities.length > 0 ? apiActivities : 
                         mockActivities[destination] || mockActivities.MIA

    // Limitar a 6 actividades y mezclar
    finalActivities = finalActivities
      .sort(() => Math.random() - 0.5)
      .slice(0, 6)

    console.log('🎉 Actividades finales:', finalActivities.length)

    return NextResponse.json({
      success: true,
      activities: finalActivities,
      destination: coords.city,
      travelerType: travelerType,
      count: finalActivities.length,
      source: apiActivities.length > 0 ? 'opentripmap' : 'mock'
    })

  } catch (error) {
    console.error('💥 ERROR en API de actividades:', error)
    
    const destination = new URL(request.url).searchParams.get('destination') || 'MIA'
    
    return NextResponse.json({
      success: false,
      activities: mockActivities[destination] || mockActivities.MIA,
      message: 'Error en API, usando datos de demostración',
      source: 'error-fallback'
    })
  }
}