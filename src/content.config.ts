import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const optionalDate = z.preprocess(
	(value) => (value === "" || value === null ? undefined : value),
	z.coerce.date().optional(),
);

const blog = defineCollection({
	loader: glob({ base: "./src/content/blog", pattern: "**/*.mdx" }),
	schema: z.object({
		title: z.string().trim().min(1),
		description: z.string().trim().min(1),
		publishedAt: z.coerce.date(),
		updatedAt: optionalDate,
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(true),
		cover: z
			.string()
			.nullish()
			.transform((value) => value || undefined),
	}),
});

export const collections = { blog };
