import './globals.css'
import { Inter } from 'next/font/google'
import { Providers } from './providers/Providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Travelbudget - Encuentra tu viaje perfecto',
  description: 'Plataforma inteligente para encontrar paquetes de viaje según tu tipo de viajero',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-white">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  )
}