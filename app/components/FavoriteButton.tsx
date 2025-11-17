'use client'

import { useState, useEffect } from 'react'
import { useFavorites } from '../hooks/useFavorites'

interface FavoriteButtonProps {
  type: 'flight' | 'hotel'
  itemId: string
  itemData: any
  size?: 'sm' | 'md' | 'lg'
}

export default function FavoriteButton({ type, itemId, itemData, size = 'md' }: FavoriteButtonProps) {
  const { favorites, addFavorite, removeFavorite, isFavorite, loading } = useFavorites()
  const [isFav, setIsFav] = useState(false)
  const [animating, setAnimating] = useState(false)

  // Sincronizar con el estado de favoritos
  useEffect(() => {
    setIsFav(isFavorite(type, itemId))
  }, [favorites, type, itemId, isFavorite])

  const handleToggleFavorite = async () => {
    if (loading) return
    
    setAnimating(true)
    
    try {
      if (isFav) {
        // Encontrar el favoriteId para eliminar
        const favorite = favorites.find(fav => fav.type === type && fav.itemId === itemId)
        if (favorite) {
          await removeFavorite(favorite.id)
        }
      } else {
        await addFavorite(type, itemId, itemData)
      }
    } catch (error) {
      console.error('Error toggle favorite:', error)
    } finally {
      setTimeout(() => setAnimating(false), 300)
    }
  }

  const sizeClasses = {
    sm: 'w-6 h-6 text-sm',
    md: 'w-8 h-8 text-base',
    lg: 'w-10 h-10 text-lg'
  }

  return (
    <button
      onClick={handleToggleFavorite}
      disabled={loading}
      className={`
        ${sizeClasses[size]}
        flex items-center justify-center
        rounded-full transition-all duration-300
        ${isFav 
          ? 'bg-red-500 text-white shadow-lg transform scale-110' 
          : 'bg-white/80 text-gray-400 hover:text-red-400 hover:bg-white hover:shadow-md border border-gray-200'
        }
        ${animating ? 'animate-pulse' : ''}
        disabled:opacity-50 disabled:cursor-not-allowed
      `}
      title={isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
    >
      {isFav ? '❤️' : '🤍'}
    </button>
  )
}