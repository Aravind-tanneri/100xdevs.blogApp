import { createMiddleware } from "hono/factory";
import { verify } from "hono/jwt";


export const authMiddleware = createMiddleware(async (c, next) => {
  const jwt = c.req.header('Authorization')

  try {
    if (!jwt) throw new Error("token not found");
    const token = jwt.split(' ')[1]
    const payload = await verify(token, c.env.JWT_SECRET, 'HS256') as { id: string, email: string }
    c.set('userId', payload.id);
    await next()
  } catch (e) {
    c.status(401);
    return c.json({ error: "unauthorized" })
  }
});