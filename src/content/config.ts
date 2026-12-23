import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Young Network'),
    category: z.enum(['music', 'techno', 'life-tips']),
    tags: z.array(z.string()).default([]),
    heroImage: z.string().refine((v) => v.startsWith('/') || v.startsWith('http'), {
      message: 'heroImage must be an absolute URL or /public path'
    }),
    heroImageAlt: z.string(),
    heroImageWidth: z.number().min(1200).default(1600),
    heroImageHeight: z.number().default(900),
    videoId: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false)
  })
});

export const collections = { posts };
