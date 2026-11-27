import { defineCollection } from "astro:content";
import { z } from "zod";
import { glob } from "astro/loaders";

const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    flagship: z.boolean().default(false),
    points: z.array(
      z.object({
        name: z.string(),
        shortLabel: z.string().optional(),
        summary: z.string(),
      })
    ),
    pillars: z.array(z.string()).length(3),
    gradientFrom: z.string(),
    gradientTo: z.string(),
    order: z.number().int(),
    anchor: z.string(),
    inSlider: z.boolean().default(true),
    sliderText: z.string(),
    illustration: z.enum(["ai", "cloud", "cyber"]),
    image: z.string().optional(),
    backgroundVideo: z.string().optional(),
  }),
});

export const collections = { products };
