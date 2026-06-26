import { PrismaClient } from "../generated/prisma/client"

export type HonoEnv = {
  Bindings: {
    DATABASE_URL: string
    JWT_SECRET: string
  }
  Variables: {
    userId: string
    prisma: PrismaClient
  }
}