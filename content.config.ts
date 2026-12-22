import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: '**/*.md',
      schema: z.object({
        layout: z.enum(['home', 'page', 'section', 'article']).default('page'),
        eyebrow: z.string().optional(),
        date: z.string().optional(),
        tags: z.array(z.string()).default([]),
        order: z.number().optional(),
      }),
    }),
  },
})
