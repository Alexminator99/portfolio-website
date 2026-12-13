import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { file } from 'astro/loaders';

/**
 * Projects and experience are the source of truth for the portfolio.
 * Add or edit an entry in src/data/*.json — schema-validated at build time.
 */
const localized = z.object({ en: z.string(), es: z.string() });

const projects = defineCollection({
  loader: file('src/data/projects.json'),
  schema: ({ image }) => z.object({
    name: z.string(),
    company: z.string(),
    description: localized,
    product: z.object({
      platforms: z.string(),
      icon: image(),
      device: z.enum(['phone', 'laptop']),
      preview: image(),
      screenshot: image(),
      caption: localized,
      alt: localized,
      comparison: z.object({
        phone: image(),
        phoneAlt: localized,
        tablet: image(),
        tabletAlt: localized,
        caption: localized,
      }).optional(),
    }).optional(),
    study: z.object({
      title: localized,
      challenge: localized,
      approach: localized,
      result: localized,
    }).optional(),
    links: z
      .object({
        appStore: z.url().optional(),
        playStore: z.url().optional(),
        web: z.object({ en: z.url(), es: z.url() }).optional(),
        setapp: z.url().optional(),
      })
      .default({}),
    order: z.number().default(99),
  }),
});

const experience = defineCollection({
  loader: file('src/data/experience.json'),
  schema: z.object({
    company: z.string(),
    role: localized,
    dateRange: localized,
    location: localized,
    description: localized,
    tags: z.array(z.string()).default([]),
    current: z.boolean().default(false),
    order: z.number(),
  }),
});

const articles = defineCollection({
  loader: file('src/data/articles.json'),
  schema: z.object({
    project: reference('projects'),
    title: localized,
    description: localized,
    sections: z.array(z.object({
      heading: localized,
      body: localized,
      example: localized.optional(),
    })).min(1),
    order: z.number(),
  }),
});

export const collections = { projects, experience, articles };
