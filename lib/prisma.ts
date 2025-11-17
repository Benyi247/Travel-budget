import { PrismaClient } from '@prisma/client'

// Esto evita que se creen múltiples instancias de Prisma en desarrollo
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined
}

// Crea una nueva instancia o usa la existente
export const prisma = globalForPrisma.prisma ?? new PrismaClient()

// En desarrollo, guarda la instancia en global para reutilizarla
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}