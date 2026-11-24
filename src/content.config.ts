import { defineCollection } from "astro:content";
import { z } from "zod";
import { glob } from "astro/loaders";

// One markdown file per product under src/content/products/. Everything shown on
// the What We Do page and the home slider is driven by this collection, not hardcoded.
const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),            // short one-liner on the What We Do block
    description: z.string(),        // long paragraph on the What We Do block
    points: z.array(z.string()),    // bullet list on the What We Do block
    gradientFrom: z.string(),       // hex, start of the block gradient
    gradientTo: z.string(),         // hex, end of the block gradient
    order: z.number().int(),        // sort order on What We Do
    anchor: z.string(),             // #anchor on /what-we-do (e.g. "cloud")
    inSlider: z.boolean().default(false),
    sliderText: z.string().optional(),         // required when inSlider
    illustration: z.enum(["cloud", "shield", "network"]).optional(),
  }),
});

export const collections = { products };
