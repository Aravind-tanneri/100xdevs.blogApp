import { Hono } from 'hono'
import { HonoEnv } from '../types/hono';
import { authMiddleware } from '../middlewares/auth';

export const blogRouter= new Hono<HonoEnv>({ strict: false }); 

blogRouter.use("*", authMiddleware);

blogRouter.post('/', async (c) => {
  const userId= c.get('userId');
  const prisma = c.get('prisma');
  const { title, content } = await c.req.json()
  const post = await prisma.post.create({
    data: {
      title: title,
      content: content,
      authorId: userId
    }
  })
  return c.json({
    id: post.id
  })
});

 blogRouter.put('/', async (c) => {
  const userId= c.get('userId');
  const prisma = c.get('prisma');
  const { id, title, content } = await c.req.json()
  const post = await prisma.post.update({
    where: {
      id: id,
      authorId: userId
    },
    data: {
      title: title,
      content: content
    }
  })
  return c.json({
    id: post.id
  })
});

 blogRouter.get('/bulk',async (c) => {
  const prisma =c.get('prisma')
  const posts = await prisma.post.findMany()
  return c.json(posts);

});

 blogRouter.get('/:id', async (c) => {
  const id = c.req.param('id')
  const prisma = c.get('prisma');
  const post = await prisma.post.findUnique({
    where: {
      id: id
    }
  })
  return c.json(post)
});