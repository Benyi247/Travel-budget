'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'

export interface UserPreferences {
  travelerType: string
  budgetRange: 'low' | 'medium' | 'high'
  interests: string[]
  notifications: boolean
  newsletter: boolean
}

export function useUserPreferences() {
  const { data: session } = useSession()
  const [preferences, setPreferences] = useState<UserPreferences>({
    travelerType: 'Normal',
    budgetRange: 'medium',
    interests: ['playa', 'cultura'],
    notifications: true,
    newsletter: true
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // En una app real, aquí cargarías las preferencias desde tu API
    if (session?.user?.travelerType) {
      setPreferences(prev => ({
        ...prev,
        travelerType: session.user.travelerType
      }))
    }
    setLoading(false)
  }, [session])

  const updatePreferences = async (newPreferences: UserPreferences) => {
    setLoading(true)
    try {
      // Simular guardado en API
      await new Promise(resolve => setTimeout(resolve, 1000))
      setPreferences(newPreferences)
      
      // Aquí iría la llamada real a tu API
      // await fetch('/api/user/preferences', {
      //   method: 'PUT',
      //   body: JSON.stringify(newPreferences)
      // })
      
      return { success: true }
    } catch (error) {
      console.error('Error updating preferences:', error)
      return { success: false, error: 'No se pudieron guardar las preferencias' }
    } finally {
      setLoading(false)
    }
  }

  return { preferences, loading, updatePreferences }
}