import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
	work: defineCollection({
		// Load Markdown files in the src/content/work directory.
		loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
		schema: z.object({
			title: z.string(),
			description: z.string(),
			publishDate: z.coerce.date(),
			tags: z.array(z.string()),
			img: z.string(),
			img_alt: z.string().optional(),
			projectUrl: z.string().optional(),
			platform: z.enum(['web', 'mobile', 'tv']).default('web'),
			storeUrl: z.string().optional(),
			repoUrl: z.string().optional(),
			screens: z.array(z.string()).optional(),
		}),
	}),
};
