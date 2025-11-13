// src/components/contentful/HeroBanner.tsx
import { HeroBanner as HeroBannerType } from '@/lib/types/contentful';
import Link from 'next/link';
import Image from 'next/image';

interface HeroBannerProps {
    data: HeroBannerType;
}

export function HeroBanner({ data }: HeroBannerProps) {
    const { title, subtitle, ctaLabel, ctaUrl, image } = data;
    const hasValidImage = !!image?.url;

    return (
        <section className="relative bg-gray-900 text-white rounded-2xl overflow-hidden">
            {hasValidImage ? (
                <div className="absolute inset-0 z-0">
                    <Image
                        src={image.url}
                        alt={image.description || title}
                        fill
                        className="object-cover opacity-40"
                        priority
                    />
                </div>
            ) : (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 z-0" />
            )}

            <div className="relative z-10 px-8 py-16 md:py-24 text-center">
                <div className="max-w-3xl mx-auto space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">{title}</h1>

                    {subtitle && (
                        <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
                            {subtitle}
                        </p>
                    )}

                    {ctaLabel && ctaUrl && (
                        <div className="pt-6">
                            <Link
                                href={ctaUrl}
                                className="inline-block bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
                            >
                                {ctaLabel}
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
