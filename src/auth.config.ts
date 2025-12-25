import type { NextAuthConfig } from "next-auth"
import { NextResponse } from "next/server"

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard") || nextUrl.pathname.startsWith("/admin") || nextUrl.pathname.startsWith("/consultant") || nextUrl.pathname.startsWith("/student") || nextUrl.pathname.startsWith("/office")

      if (isOnDashboard) {
        if (isLoggedIn) return true
        return false // Redirect unauthenticated users to login page
      }
      return true
    },
    // Add jwt/session callbacks for role persistence
    async jwt({ token, user }) {
        if (user) {
            token.role = user.role
            token.id = user.id
        }
        return token
    },
    async session({ session, token }) {
        if (token && session.user) {
            session.user.role = token.role as any
            session.user.id = token.id as string
        }
        return session
    }
  },
} satisfies NextAuthConfig
