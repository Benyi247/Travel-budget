'use client'

import { useState, useEffect } from 'react'

interface Activity {
  name: string
  type: string
  price: number
  duration: string
  emoji: string
  rating?: string
  address?: string
  source?: string
}

interface ActivitiesRecommendationsProps {
  destination: string
  travelerType: string
  days: number
  budget: number
}

export default function ActivitiesRecommendations({ 
  destination, 
  travelerType, 
  days, 
  budget 
}: ActivitiesRecommendationsProps) {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true)
        setError(null)
        
        console.log('🎯 Buscando actividades reales...')
        const response = await fetch(
          `/api/activities?destination=${destination}&travelerType=${travelerType}`
        )
        
        const data = await response.json()
        
        if (data.success) {
          setActivities(data.activities)
          console.log('✅ Actividades cargadas:', data.activities.length)
        } else {
          setActivities(data.activities)
          setError('Usando datos de demostración')
        }
      } catch (err) {
        console.error('Error fetching activities:', err)
        setError('No se pudieron cargar las actividades')
        // Usar datos mock como fallback
        setActivities(getMockActivities())
      } finally {
        setLoading(false)
      }
    }

    fetchActivities()
  }, [destination, travelerType])

  // Función de respaldo con datos mock
  const getMockActivities = (): Activity[] => {
    const mockData: { [key: string]: Activity[] } = {
      'MIA': [
        { name: 'South Beach', type: 'Playa', price: 0, duration: '2-3 horas', emoji: '🏖️', rating: '4.8' },
        { name: 'Little Havana Tour', type: 'Cultural', price: 0, duration: '2 horas', emoji: '🎵', rating: '4.5' },
        { name: 'Wynwood Walls', type: 'Arte', price: 12, duration: '1.5 horas', emoji: '🎨', rating: '4.7' },
        { name: 'Vizcaya Museum', type: 'Historia', price: 22, duration: '2 horas', emoji: '🏰', rating: '4.6' },
        { name: 'Bayside Marketplace', type: 'Compras', price: 50, duration: '3 horas', emoji: '🛍️', rating: '4.3' },
        { name: 'Miami Seaquarium', type: 'Familiar', price: 45, duration: '4 horas', emoji: '🐬', rating: '4.2' }
      ],
      'SCL': [
        { name: 'Cerro San Cristóbal', type: 'Naturaleza', price: 0, duration: '3 horas', emoji: '⛰️', rating: '4.9' },
        { name: 'Museo de Bellas Artes', type: 'Cultural', price: 8, duration: '2 horas', emoji: '🖼️', rating: '4.4' },
        { name: 'Mercado Central', type: 'Gastronomía', price: 25, duration: '2 horas', emoji: '🍣', rating: '4.7' },
        { name: 'Barrio Lastarria', type: 'Cultural', price: 15, duration: '2 horas', emoji: '🎭', rating: '4.6' }
      ]
    }
    
    return mockData[destination] || mockData.MIA
  }

  const totalActivitiesCost = activities.reduce((sum, activity) => sum + activity.price, 0)

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">🎯 Actividades Recomendadas</h3>
          <div className="text-sm text-gray-600">Cargando...</div>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">
          🎯 Actividades Recomendadas 
          {activities[0]?.source === 'opentripmap' && (
            <span className="ml-2 text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
              EN TIEMPO REAL
            </span>
          )}
        </h3>
        <div className="text-sm text-gray-600">
          Para {travelerType.toLowerCase()} • {days} días
        </div>
      </div>

      {error && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-yellow-800 text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {activities.map((activity, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-3">
                <span className="text-2xl group-hover:scale-110 transition-transform">
                  {activity.emoji}
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-blue-600">
                    {activity.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {activity.type} • {activity.duration}
                    {activity.rating && (
                      <span className="ml-2 text-yellow-500">
                        ⭐ {activity.rating}
                      </span>
                    )}
                  </p>
                  {activity.address && (
                    <p className="text-xs text-gray-500 mt-1">
                      📍 {activity.address}
                    </p>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold text-lg ${
                  activity.price === 0 ? 'text-green-600' : 'text-blue-600'
                }`}>
                  {activity.price === 0 ? 'GRATIS' : `$${activity.price}`}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Resumen de costos */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
        <div className="flex justify-between items-center">
          <div>
            <p className="font-semibold text-blue-900">💰 Costo estimado de actividades</p>
            <p className="text-sm text-blue-700">
              {activities.length} actividades recomendadas • 
              {activities[0]?.source === 'opentripmap' ? ' Datos en tiempo real' : ' Datos de demostración'}
            </p>
          </div>
          <p className="text-lg font-bold text-blue-900">
            ${totalActivitiesCost.toLocaleString()}
          </p>
        </div>
        
        {budget > 0 && (
          <div className="mt-2 pt-2 border-t border-blue-200">
            <p className="text-sm text-blue-700">
              Representa el <span className="font-semibold">
                {((totalActivitiesCost / budget) * 100).toFixed(1)}%
              </span> de tu presupuesto total
            </p>
          </div>
        )}
      </div>
    </div>
  )
}