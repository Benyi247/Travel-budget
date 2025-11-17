'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '../components/Header'

// Datos de destinos por continente
const destinationsByContinent = {
  europa: [
    {
      id: 1,
      name: 'Santorini, Grecia',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&w=600&h=400&fit=crop&crop=center',
      country: 'Grecia',
      description: 'Atardeceres inolvidables sobre el mar Egeo',
      bestFor: ['Parejas', 'Lujo', 'Fotografía'],
      priceRange: '$$$',
      rating: 4.9,
      experiences: ['Puestas de sol', 'Viñedos', 'Playas únicas']
    },
    {
      id: 2,
      name: 'Paris, Francia',
      image: 'https://plus.unsplash.com/premium_photo-1661919210043-fd847a58522d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      country: 'Francia',
      description: 'La ciudad del amor, arte y gastronomía',
      bestFor: ['Parejas', 'Cultura', 'Arte'],
      priceRange: '$$$',
      rating: 4.8,
      experiences: ['Torre Eiffel', 'Museos', 'Gastronomía']
    },
    {
      id: 3,
      name: 'Roma, Italia',
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&w=600&h=400&fit=crop&crop=center',
      country: 'Italia',
      description: 'Historia viva y la mejor comida italiana',
      bestFor: ['Historia', 'Familias', 'Gastronomía'],
      priceRange: '$$',
      rating: 4.7,
      experiences: ['Coliseo', 'Vaticano', 'Gelato']
    }
  ],
  asia: [
  {
    id: 4,
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    country: 'Indonesia',
    description: 'Cultura espiritual y playas paradisíacas',
    bestFor: ['Parejas', 'Wellness', 'Aventura'],
    priceRange: '$$',
    rating: 4.9,
    experiences: ['Templos', 'Surf', 'Yoga']
  },
  {
    id: 5,
    name: 'Tokio, Japón',
    image: 'https://images.unsplash.com/photo-1551641506-ee5bf4cb45f1?q=80&w=1484&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    country: 'Japón',
    description: 'Futurismo y tradición en perfecta armonía',
    bestFor: ['Tecnología', 'Cultura', 'Gastronomía'],
    priceRange: '$$$',
    rating: 4.8,
    experiences: ['Shibuya', 'Templos', 'Sushi']  
  },
  {
    id: 6,
    name: 'Bangkok, Tailandia',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&w=600&h=400&fit=crop&crop=center',
    country: 'Tailandia',
    description: 'Templos dorados y sabores exóticos',
    bestFor: ['Aventura', 'Económico', 'Callejero'],
    priceRange: '$',
    rating: 4.6,
    experiences: ['Templos', 'Mercados', 'Comida callejera']
  }
],
  americas: [
    {
      id: 7,
      name: 'Cancún, México',
      image: 'https://images.unsplash.com/photo-1630252421399-ddde79af47b3?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      country: 'México',
      description: 'Aguas turquesas y cultura maya',
      bestFor: ['Familias', 'Playas', 'Aventura'],
      priceRange: '$$',
      rating: 4.7,
      experiences: ['Playas', 'Ruinas', 'Buceo']
    },
    {
      id: 8,
      name: 'New York, USA',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&w=600&h=400&fit=crop&crop=center',
      country: 'Estados Unidos',
      description: 'La ciudad que nunca duerme',
      bestFor: ['Cultura', 'Compras', 'Entretenimiento'],
      priceRange: '$$$',
      rating: 4.8,
      experiences: ['Broadway', 'Museos', 'Rascacielos']
    },
    {
      id: 9,
      name: 'Machu Picchu, Perú',
      image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&w=600&h=400&fit=crop&crop=center',
      country: 'Perú',
      description: 'Ciudadela inca en las alturas andinas',
      bestFor: ['Aventura', 'Historia', 'Naturaleza'],
      priceRange: '$$',
      rating: 4.9,
      experiences: ['Ruinas', 'Trekking', 'Cultura']
    }
  ]
}

// Destinos trending
const trendingDestinations = [
  {
    id: 10,
    name: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&w=600&h=400&fit=crop&crop=center',
    country: 'Emiratos Árabes',
    trend: '+45% este mes'
  },
  {
    id: 11,
    name: 'Islas Maldivas',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&w=600&h=400&fit=crop&crop=center',
    country: 'Maldivas',
    trend: '+38% este mes'
  },
  {
    id: 12,
    name: 'Reykjavik, Islandia',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&w=600&h=400&fit=crop&crop=center',
    country: 'Islandia',
    trend: '+52% este mes'
  }
]

type Continent = 'todos' | 'europa' | 'asia' | 'americas'

export default function DestinationsPage() {
  const [selectedContinent, setSelectedContinent] = useState<Continent>('todos')
  const [searchQuery, setSearchQuery] = useState('')

  const allDestinations = Object.values(destinationsByContinent).flat()
  
  const filteredDestinations = selectedContinent === 'todos' 
    ? allDestinations 
    : destinationsByContinent[selectedContinent]

  const searchedDestinations = filteredDestinations.filter(destination =>
    destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    destination.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    destination.bestFor.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Descubre el Mundo
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Explora destinos increíbles y encuentra tu próxima aventura
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar destinos, países o experiencias..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-2xl"
              />
              <div className="absolute right-3 top-3 text-gray-400">
                🔍
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-12">
        
        {/* Continent Filters */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {[
            { key: 'todos', label: '🌍 Todos los Destinos', emoji: '🌍' },
            { key: 'europa', label: '🏛️ Europa', emoji: '🏛️' },
            { key: 'asia', label: '🎌 Asia', emoji: '🎌' },
            { key: 'americas', label: '🗽 Américas', emoji: '🗽' }
          ].map((continent) => (
            <button
              key={continent.key}
              onClick={() => setSelectedContinent(continent.key as Continent)}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                selectedContinent === continent.key
                  ? 'bg-blue-500 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg'
              }`}
            >
              <span>{continent.emoji}</span>
              <span>{continent.label}</span>
            </button>
          ))}
        </div>

        {/* Trending Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              🔥 Destinos en Tendencia
            </h2>
            <div className="text-sm text-gray-500 bg-yellow-100 px-3 py-1 rounded-full">
              Actualizado hoy
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingDestinations.map((destination) => (
              <div key={destination.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img 
                    src={destination.image} 
                    alt={destination.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {destination.trend}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <h3 className="text-white font-bold text-lg">{destination.name}</h3>
                    <p className="text-blue-200 text-sm">{destination.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Main Destinations Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {selectedContinent === 'todos' ? '✨ Todos los Destinos' : 
               selectedContinent === 'europa' ? '🏛️ Europa' :
               selectedContinent === 'asia' ? '🎌 Asia' : '🗽 Américas'}
            </h2>
            <p className="text-gray-600">
              {searchedDestinations.length} destinos encontrados
            </p>
          </div>

          {searchedDestinations.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
              <div className="text-6xl mb-4">😔</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                No encontramos destinos
              </h3>
              <p className="text-gray-600 mb-6">
                Prueba con otros términos de búsqueda o selecciona otro continente
              </p>
              <button 
                onClick={() => {
                  setSearchQuery('')
                  setSelectedContinent('todos')
                }}
                className="bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors"
              >
                Mostrar Todos los Destinos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {searchedDestinations.map((destination) => (
                <div 
                  key={destination.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-200"
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={destination.image} 
                      alt={destination.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                        {destination.country}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 flex items-center space-x-1 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-full">
                      <span>⭐</span>
                      <span className="text-sm font-semibold">{destination.rating}</span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className={`text-lg font-bold ${
                        destination.priceRange === '$' ? 'text-green-600' :
                        destination.priceRange === '$$' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {destination.priceRange}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {destination.name}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {destination.description}
                    </p>

                    {/* Best For Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {destination.bestFor.map((tag) => (
                        <span 
                          key={tag}
                          className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Experiences */}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <span>🎯</span>
                        <span>{destination.experiences[0]}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>✨</span>
                        <span>{destination.experiences[1]}</span>
                      </div>
                    </div>

                    <Link 
                      href={`/search?destination=${encodeURIComponent(destination.name)}`}
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-md hover:shadow-lg block text-center"
                    >
                      Ver Paquetes
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Call to Action */}
        <section className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿No encuentras tu destino ideal?
          </h2>
          <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
            Nuestros expertos en viajes pueden crear un itinerario personalizado perfecto para ti
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/search"
              className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
            >
              🔍 Buscar Personalizado
            </Link>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-purple-600 transition-colors">
              💬 Contactar Experto
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}