import { Hono } from 'hono'
import bcrypt from 'bcryptjs'
import {decode,sign,verify} from 'hono/jwt'
import { HonoEnv } from '../types/hono';

export const userRouter= new Hono<HonoEnv>({ strict: false }); 

userRouter.post('/signup', async (c) => {

  const prisma = c.get('prisma');

  const { email, password } = await c.req.json()
  const hashedPassword =await bcrypt.hash(password, 10);
  try{
    const user = await prisma.user.create({
    data: {
      email: email,
      password: hashedPassword
    }})

    const token = await sign({
      id: user.id,
      email: user.email
    },c.env.JWT_SECRET,'HS256')

    return c.json({token});
  }catch(e){
    c.status(403);
    return c.json({error:"error while signing up"})
  }

});

userRouter.post('/signin',async (c) => {
  //connect to db client
  const prisma = c.get('prisma');
  const { email, password } = await c.req.json();
  //fetch user
  const user = await prisma.user.findUnique({
    where : {
      email: email
    }
  })
  //check user/password

  if(!user){
    c.status(403);
    return c.json({error:"user not found"})
  }

  const isValid = await bcrypt.compare(password, user.password)
  if(!isValid){
    c.status(403);
    return c.json({error:"invalid password"})
  }


  //give token

  const token = await sign({
    id: user.id,
    email: user.email
  },c.env.JWT_SECRET,'HS256')

  return c.json({token});


});
