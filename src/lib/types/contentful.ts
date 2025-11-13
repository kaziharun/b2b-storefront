export interface ContentfulImage {
    url: string;
    title?: string;
    description?: string;
}

export interface HeroBanner {
    title: string;
    subtitle?: string;
    ctaLabel?: string;
    ctaUrl?: string;
    image?: ContentfulImage;
}