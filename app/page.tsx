import Link from 'next/link'
import Header from './components/Header'
import SearchBar from './components/SearchBar'

export default function Home() {
  const travelerTypes = [
    { 
      name: 'Económico', 
      emoji: '💰', 
      color: 'from-green-50 to-emerald-100',
      description: 'Los mejores precios sin sacrificar experiencias',
      features: ['Presupuesto optimizado', 'Alojamiento económico', 'Actividades gratuitas'],
      priceRange: '$'
    },
    { 
      name: 'Normal', 
      emoji: '⭐', 
      color: 'from-blue-50 to-cyan-100',
      description: 'Equilibrio perfecto entre precio y confort',
      features: ['Hoteles 3-4 estrellas', 'Actividades balanceadas', 'Transporte cómodo'],
      priceRange: '$$'
    },
    { 
      name: 'Lujo', 
      emoji: '👑', 
      color: 'from-purple-50 to-violet-100',
      description: 'Experiencias premium y exclusivas',
      features: ['Hoteles 5 estrellas', 'Tours privados', 'Gastronomía gourmet'],
      priceRange: '$$$'
    },
    { 
      name: 'Familiar', 
      emoji: '👨‍👩‍👧‍👦', 
      color: 'from-orange-50 to-amber-100',
      description: 'Espacios amplios y actividades para todos',
      features: ['Hoteles familiares', 'Actividades infantiles', 'Espacios seguros'],
      priceRange: '$$'
    },
    { 
      name: 'Pareja', 
      emoji: '💑', 
      color: 'from-pink-50 to-rose-100',
      description: 'Escapadas románticas y momentos especiales',
      features: ['Alojamiento romántico', 'Cenas especiales', 'Actividades íntimas'],
      priceRange: '$$-$$$'
    }
  ]

  const stats = [
    { number: '10K+', label: 'Viajes Planificados', emoji: '✈️' },
    { number: '95%', label: 'Clientes Satisfechos', emoji: '😊' },
    { number: '50+', label: 'Destinos Disponibles', emoji: '🌎' },
    { number: '24/7', label: 'Soporte Personalizado', emoji: '💬' }
  ]

  const features = [
    {
      icon: '🤖',
      title: 'IA Personalizada',
      description: 'Nuestro algoritmo encuentra las mejores opciones según tu estilo de viaje'
    },
    {
      icon: '💸',
      title: 'Precios Transparentes',
      description: 'Sin cargos ocultos. Todo incluido en el precio final'
    },
    {
      icon: '🛡️',
      title: 'Reserva Segura',
      description: 'Protegemos tus datos y garantizamos las mejores tarifas'
    },
    {
      icon: '🌍',
      title: 'Destinos Únicos',
      description: 'Acceso a experiencias exclusivas y locales auténticas'
    }
  ]

  const testimonials = [
    {
      name: 'Ana Martínez',
      type: 'Viajera Familiar',
      comment: 'Encontré el paquete perfecto para nuestras vacaciones familiares. Los niños amaron las actividades recomendadas.',
      rating: 5
    },
    {
      name: 'Carlos Rodríguez',
      type: 'Viajero de Lujo', 
      comment: 'Las experiencias gourmet y los hoteles exclusivos superaron todas mis expectativas. ¡Volveré a usar TravelBudget!',
      rating: 5
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10"></div>
        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span>🚀</span>
              <span>Plataforma Inteligente de Viajes</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Viaja Smarter, 
              <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent"> No Harder</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              Descubre paquetes personalizados que se adaptan perfectamente a tu 
              <span className="text-blue-500 font-medium"> estilo de viaje y presupuesto</span>
            </p>

            {/* Search Bar Component */}
            <SearchBar />

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 flex items-center justify-center space-x-1">
                    <span>{stat.emoji}</span>
                    <span>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Traveler Types */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Encuentra Tu Estilo de Viaje
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nuestro sistema de IA analiza tus preferencias para ofrecerte las mejores opciones
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
            {travelerTypes.map((type) => (
              <div 
                key={type.name}
                className={`bg-gradient-to-br ${type.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-white/50 group`}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {type.emoji}
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{type.name}</h3>
                  <span className="text-sm font-bold text-gray-700 bg-white/50 px-2 py-1 rounded-full">
                    {type.priceRange}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {type.description}
                </p>
                
                <ul className="space-y-2">
                  {type.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-xs text-gray-600">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cómo Funciona TravelBudget
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tres simples pasos para tu viaje perfecto
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 shadow-lg">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Elige Tu Estilo</h3>
              <p className="text-gray-600">
                Selecciona tu tipo de viajero y preferencias. Nuestra IA entenderá exactamente lo que buscas.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 shadow-lg">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Encuentra Opciones</h3>
              <p className="text-gray-600">
                Recibe recomendaciones personalizadas de vuelos, hoteles y actividades.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Reserva y Viaja</h3>
              <p className="text-gray-600">
                Confirma tu paquete y prepárate para una experiencia increíble.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Lo Que Dicen Nuestros Viajeros
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experiencias reales de viajeros como tú
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.type}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
                <div className="flex text-yellow-400">
                  {'★'.repeat(testimonial.rating)}
                  {'☆'.repeat(5 - testimonial.rating)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ¿Listo para tu Próxima Aventura?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Descubre cómo TravelBudget puede transformar tu forma de viajar
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/search"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl inline-flex items-center justify-center"
            >
              🚀 Comenzar a Buscar
            </Link>
            <Link 
              href="/auth/signup"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center"
            >
              ✨ Crear Cuenta Gratis
            </Link>
          </div>
          
          {/* Demo Credentials */}
          <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-md mx-auto">
            <p className="text-white text-sm">
              <strong>¿Solo quieres probar?</strong> Usa:{' '}
              <span className="font-mono bg-white/20 px-2 py-1 rounded">
                demo@travelbudget.com / demo123
              </span>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}