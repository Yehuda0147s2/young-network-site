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
    draft: z.boolean().default(false),
    // Upgrades
    format: z.enum(['guide', 'video', 'alert', 'mix']).optional(),
    series: z.string().optional(),
    readingTime: z.number().positive().optional(),
    tldr: z.array(z.string()).min(2).max(4).optional(),
    checklist: z.array(z.string()).optional(),
    gear: z.array(z.string()).optional(),
    videoSummary: z.string().optional(),
    highlights: z.array(z.object({
      timestamp: z.string().optional(),
      note: z.string()
    })).optional()
  })
});

export const collections = { posts };
