import { Hono } from 'hono'
import { PrismaClient } from './generated/prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import { prismaMiddleware } from './middlewares/prisma';
import { userRouter } from './routes/user';
import { blogRouter } from './routes/blog';
import { HonoEnv } from './types/hono';

const app = new Hono<HonoEnv>({ strict: false }).basePath('/api/v1');

app.use("*", prismaMiddleware);


app.route('/user',userRouter);
app.route('/blog',blogRouter);


export default app
