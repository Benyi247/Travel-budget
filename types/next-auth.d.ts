import NextAuth from 'next-auth'

declare module 'next-auth' {
  interface User {
    id: string
    travelerType?: string
  }

  interface Session {
    user: {
      id: string
      email: string
      name?: string
      travelerType?: string
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    travelerType?: string
  }
}