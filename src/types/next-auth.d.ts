import { Role } from "./role"
import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      role: Role
      id: String
    } & DefaultSession["user"]
  }

  interface User {
      role: Role
  }
}

declare module "next-auth/jwt" {
    interface JWT {
        role: Role
        id: String
    }
}
