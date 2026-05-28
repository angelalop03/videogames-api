const { z } = require('zod');

exports.studioSchema = z.object({
  name: z.string().min(1).max(255),
  country: z.string().max(100).optional(),
  founded_year: z.number().int().min(1900).max(2100).optional(),
});