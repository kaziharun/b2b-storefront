import { contentfulClient, fallbackHeroBanner } from './client';
import { HeroBanner } from '@/lib/types/contentful';

// Interface for the expected fields structure
interface HeroBannerFields {
    title?: string;
    subtitle?: string;
    ctaLabel?: string;
    ctaUrl?: string;
    image?: {
        fields?: {
            file?: {
                url?: string;
            };
            title?: string;
            description?: string;
        };
    };
}

export async function getHeroBanner(): Promise<HeroBanner> {
    // Return fallback if Contentful client is not configured
    if (!contentfulClient) {
        console.warn('Contentful client not configured - using fallback data');
        return fallbackHeroBanner;
    }

    try {
        const response = await contentfulClient.getEntries({
            content_type: 'heroBanner',
            limit: 1,
        });

        if (response.items.length === 0) {
            console.warn('No hero banner found in Contentful - using fallback data');
            return fallbackHeroBanner;
        }

        // Use type assertion for the fields since we know the structure
        const fields = response.items[0].fields as HeroBannerFields;

        // Build the banner with safe property access
        const banner: HeroBanner = {
            title: fields.title?.trim() || fallbackHeroBanner.title,
            subtitle: fields.subtitle?.trim() || fallbackHeroBanner.subtitle,
            ctaLabel: fields.ctaLabel?.trim() || fallbackHeroBanner.ctaLabel,
            ctaUrl: fields.ctaUrl?.trim() || fallbackHeroBanner.ctaUrl,
        };

        // Handle image with safe property access
        const imageUrl = fields.image?.fields?.file?.url;
        if (imageUrl) {
            banner.image = {
                url: `https:${imageUrl}`,
                title: fields.image?.fields?.title,
                description: fields.image?.fields?.description,
            };
        }

        return banner;

    } catch (error) {
        console.error('Error fetching hero banner from Contentful:', error);
        return fallbackHeroBanner;
    }
}