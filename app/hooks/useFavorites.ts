'use client'

import { useState, useEffect } from 'react'

interface Favorite {
  id: string
  type: 'flight' | 'hotel'
  itemId: string
  itemData: any
  createdAt: string
}

interface UseFavoritesReturn {
  favorites: Favorite[]
  loading: boolean
  error: string | null
  addFavorite: (type: 'flight' | 'hotel', itemId: string, itemData: any) => Promise<void>
  removeFavorite: (favoriteId: string) => Promise<void>
  isFavorite: (type: 'flight' | 'hotel', itemId: string) => boolean
  refreshFavorites: () => Promise<void>
}

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<Favorite[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // SIMULACIÓN - Favoritos deshabilitados temporalmente
  const fetchFavorites = async () => {
    setLoading(true)
    setTimeout(() => {
      setFavorites([])
      setLoading(false)
    }, 100)
  }

  const addFavorite = async (type: 'flight' | 'hotel', itemId: string, itemData: any) => {
    console.log('❤️ Función de favoritos deshabilitada temporalmente')
    // No hacer nada - favoritos deshabilitados
  }

  const removeFavorite = async (favoriteId: string) => {
    console.log('🗑️ Función de favoritos deshabilitada temporalmente')
    // No hacer nada - favoritos deshabilitados
  }

  const isFavorite = (type: 'flight' | 'hotel', itemId: string) => {
    return false // Siempre retorna false
  }

  useEffect(() => {
    fetchFavorites()
  }, [])

  return {
    favorites,
    loading,
    error,
    addFavorite,
    removeFavorite,
    isFavorite,
    refreshFavorites: fetchFavorites
  }
}