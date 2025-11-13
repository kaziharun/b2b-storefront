'use client';

import { useState } from 'react';

interface ProductImageProps {
    src: string;
    alt: string;
    className?: string;
    showDebug?: boolean;
}

export function ProductImage({ src, alt, className = '', showDebug = false }: ProductImageProps) {
    const [imageError, setImageError] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    if (showDebug) {
        console.log('ProductImage Debug:', { src, alt, imageError, imageLoaded });
    }

    if (!src || imageError) {
        return (
            <div className={`bg-gray-200 flex items-center justify-center ${className}`}>
        <span className="text-gray-500 text-sm text-center p-4">
          No image available
            {showDebug && src && `\n(URL: ${src})`}
        </span>
            </div>
        );
    }

    return (
        <div className="relative">
            <img
                src={src}
                alt={alt}
                className={className}
                onError={() => {
                    if (showDebug) console.log('Image failed to load:', src);
                    setImageError(true);
                }}
                onLoad={() => {
                    if (showDebug) console.log('Image loaded successfully:', src);
                    setImageLoaded(true);
                }}
                loading="lazy"
            />
            {showDebug && !imageLoaded && !imageError && (
                <div className="absolute inset-0 bg-blue-100 bg-opacity-50 flex items-center justify-center">
                    <span className="text-blue-600 text-xs">Loading...</span>
                </div>
            )}
        </div>
    );
}