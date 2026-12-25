import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      summary: z.string(),
      tags: z.array(z.string()),
      featured: z.boolean().default(false),
      order: z.number().int().positive(),
      hasAward: z.boolean().default(false),
      awardText: z.string().optional(),
      heroTheme: z.enum(["light", "dark", "cream"]).default("light"),
      coverImage: image(),
      palette: z.array(z.string()).default(["#000000", "#ffffff"]),
    }),
});

export const collections = { work };
