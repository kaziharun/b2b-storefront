"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    const router = useRouter();

    useEffect(() => {
        console.error("Product page error:", error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Something went wrong 😕</h1>
            <p className="text-gray-600 mb-8 max-w-md">
                We couldn’t load the product details. This may be due to a temporary issue or a missing product.
            </p>

            <div className="flex gap-4">
                <button
                    onClick={() => reset()} // Try again (re-renders the route)
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                    Try Again
                </button>
                <button
                    onClick={() => router.push("/products")}
                    className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
                >
                    Back to Products
                </button>
            </div>
        </div>
    );
}
