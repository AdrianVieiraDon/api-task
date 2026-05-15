import { Router } from 'express';
import { authLimiter } from '../middleware/rateLimiter';
import { validateBody } from '../middleware/validate.middleware';
import { register, login } from '../controllers/auth.controller';
import { z } from 'zod';

const authSchema = z.object({
  email:    z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const authRouter = Router();

authRouter.post('/register', authLimiter, validateBody(authSchema), register);
authRouter.post('/login',    authLimiter, validateBody(authSchema), login);
