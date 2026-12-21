import { defineCollection, z } from 'astro:content';

const experienceCollection = defineCollection({
    type: 'data',
    schema: z.object({
        id: z.string(),
        company: z.string(),
        role: z.string(),
        period: z.string(),
        location: z.string().optional(),
        description: z.string().optional(),
        highlights: z.array(z.string()).optional(),
        technologies: z.array(z.string()).optional(),
        locale: z.enum(['es', 'en']),
        order: z.number().optional(),
        certificateUrl: z.string().optional(),
        contractType: z.string().optional(), // e.g., Full-time, Freelance, Contract
        workMode: z.string().optional(),     // e.g., Remoto, Presencial, Híbrido
    })
});

const projectCollection = defineCollection({
    type: 'data',
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        image: image().optional(),
        tags: z.array(z.string()),
        link: z.string().optional(),
        github: z.string().optional(),
        featured: z.boolean().default(false),
        locale: z.enum(['es', 'en']),
        order: z.number().optional(),
        isProduction: z.boolean().default(false),
    })
});

const educationCollection = defineCollection({
    type: 'data',
    schema: ({ image }) => z.object({
        institution: z.string(),
        degree: z.string(),
        period: z.string(),
        description: z.string().optional(),
        highlights: z.array(z.string()).optional(),
        image: image().optional(),
        certificateUrl: z.string().optional(),
        locale: z.enum(['es', 'en']),
        order: z.number().optional(),
    })
});

const courseCollection = defineCollection({
    type: 'data',
    schema: ({ image }) => z.object({
        title: z.string(),
        platform: z.string(),
        date: z.string(),
        link: z.string().optional(),
        credentialId: z.string().optional(),
        image: image().optional(),
        locale: z.enum(['es', 'en']),
        order: z.number().optional(),
    })
});

const blogCollection = defineCollection({
    type: 'content',
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.date(),
        updatedDate: z.date().optional(),
        heroImage: image().optional(),
        tags: z.array(z.string()),
        locale: z.enum(['es', 'en']),
    })
});

export const collections = {
    'experience': experienceCollection,
    'projects': projectCollection,
    'blog': blogCollection,
    'education': educationCollection,
    'courses': courseCollection,
};
