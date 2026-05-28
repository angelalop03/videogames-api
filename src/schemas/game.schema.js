const { z } = require('zod');

exports.gameSchema = z.object({
  title: z.string().min(1).max(255),
  genre: z.string().max(100).optional(),
  release_year: z.number().int().min(1900).max(2100).optional(),
  studio_id: z.number().int().positive(),
});