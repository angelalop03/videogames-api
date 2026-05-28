const { z } = require('zod');

exports.registerSchema = z.object({
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9]+$/, 'Solo alfanumérico'),
  email: z.string().email(),
  password: z.string().min(8).regex(/[A-Z]/, 'Necesita mayúscula').regex(/[0-9]/, 'Necesita número'),
});

exports.loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});