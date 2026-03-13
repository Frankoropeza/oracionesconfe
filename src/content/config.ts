import { defineCollection, z } from "astro:content";

const oraciones = defineCollection({
  type: "content",
  schema: z.object({
    title:            z.string(),
    description:      z.string().max(160),
    pubDate:          z.date(),
    categoria:        z.string(),
    duracion_lectura: z.number().default(3),
    imagen:           z.string().optional(),
    draft:            z.boolean().default(false),
  }),
});

export const collections = { oraciones };
