import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const oraciones = defineCollection({
  loader: glob({ base: "./src/content/oraciones", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title:            z.string(),
    description:      z.string().max(160),
    pubDate:          z.date(),
    categoria:        z.string(),
    duracion_lectura: z.number().default(3),
    imagen:           z.string().optional(),
    draft:            z.boolean().default(false),
  }).strict(),
});

export const collections = { oraciones };
