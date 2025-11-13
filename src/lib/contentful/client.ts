import { createClient } from 'contentful';
import { HeroBanner } from '@/lib/types/contentful';

// Check if Contentful is configured
const isContentfulConfigured =
    process.env.CONTENTFUL_SPACE_ID &&
    process.env.CONTENTFUL_CDA_TOKEN;

export const contentfulClient = isContentfulConfigured
    ? createClient({
        space: process.env.CONTENTFUL_SPACE_ID!,
        accessToken: process.env.CONTENTFUL_CDA_TOKEN!,
        environment: process.env.CONTENTFUL_ENV || 'master',
    })
    : null;

// Enhanced fallback data
export const fallbackHeroBanner: HeroBanner = {
    title: 'Welcome to Our B2B Store',
    subtitle: 'Discover premium products for your business needs',
    ctaLabel: 'Browse Products',
    ctaUrl: '/products',
};