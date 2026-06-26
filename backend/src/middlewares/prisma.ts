import { createMiddleware } from "hono/factory";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";


export const prismaMiddleware= createMiddleware( async (c,next) =>{
  const prisma= new PrismaClient({
    adapter: new PrismaNeon({
      connectionString: c.env.DATABASE_URL
    })
  })
  c.set('prisma',prisma);
  await next();
});
