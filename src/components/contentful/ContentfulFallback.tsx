'use client';

import { useEffect } from 'react';

interface ContentfulFallbackProps {
    error?: Error;
    componentName: string;
}

export function ContentfulFallback({ error, componentName }: ContentfulFallbackProps) {
    useEffect(() => {
        if (error) {
            console.error(`Contentful error in ${componentName}:`, error);
        }
    }, [error, componentName]);

    return (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <div className="text-yellow-800">
                <h3 className="font-semibold mb-2">
                    Content temporarily unavailable
                </h3>
                <p className="text-sm">
                    We are having trouble loading the {componentName}. Please check back later.
                </p>
                {error && (
                    <p className="text-xs mt-2 text-yellow-600">
                        Error: {error.message}
                    </p>
                )}
            </div>
        </div>
    );
}