import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";

import { getMagentoProductByUrlKey, getMagentoProducts } from "@/lib/magento/services";
import { formatPrice, formatDescription } from "@/lib/utils";
import { ProductImage } from "@/components/products/ProductImage";
import RelatedProducts from "./RelatedProducts"; // ✅ Import here

type Params = { slug: string };

// ---------------------------
// 🧠 Generate Metadata
// ---------------------------
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
    const resolvedParams = await params; // <-- unwrap the promise
    const { slug } = resolvedParams;

    if (!slug) return { title: "Product Not Found", description: "" };

    const product = await getMagentoProductByUrlKey(slug);

    if (!product) {
        return {
            title: "Product Not Found | Benuta",
            description: "The requested product could not be found.",
        };
    }

    const description = formatDescription(product.description, 160);
    const imageUrl = product.image?.startsWith("/")
        ? `https://b2b.benuta.com${product.image}`
        : product.image || "/placeholder.png";

    return {
        title: `${product.name} | Benuta`,
        description,
        openGraph: {
            title: product.name,
            description,
            images: [imageUrl],
        },
    };
}


// ---------------------------
// 🏗️ Main Page Component
// ---------------------------
export default async function ProductDetailPage({ params }: { params: Promise<Params> }) {
    const { slug } = await params; // <-- unwrap the promise

    if (!slug) notFound();

    const product = await getMagentoProductByUrlKey(slug);

    if (!product) notFound();

    const imageUrl = product.image?.startsWith("/")
        ? `https://b2b.benuta.com${product.image}`
        : product.image || "/placeholder.png";

    return (
        <div className="max-w-6xl mx-auto space-y-12 px-4 md:px-6 lg:px-8 py-8">
            {/* Product Info */}
            <div className="grid md:grid-cols-2 gap-10">
                <ProductImage
                    src={imageUrl}
                    alt={product.name}
                    className="w-full h-96 object-cover rounded-xl shadow-sm"
                />

                <div className="space-y-6">
                    <header>
                        <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                        <p className="text-2xl font-semibold text-blue-600 mt-2">
                            {formatPrice(product.price, product.currency)}
                        </p>
                    </header>

                    <p className="text-gray-700 leading-relaxed">
                        {formatDescription(product.description, 200)}
                    </p>

                    <div className="flex flex-wrap gap-3 items-center text-sm">
            <span
                className={`px-3 py-1 rounded-full font-medium ${
                    product.inStock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                }`}
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
                        {product.sku && <span className="text-gray-500">SKU: {product.sku}</span>}
                        {product.category && (
                            <span className="text-gray-500">Category: {product.category}</span>
                        )}
                    </div>

                    <button
                        disabled={!product.inStock}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {product.inStock ? "Add to Cart" : "Out of Stock"}
                    </button>
                </div>
            </div>

            {/* Product Description */}
            {product.description && (
                <section className="border-t pt-10">
                    <h2 className="text-2xl font-semibold mb-4">Product Description</h2>
                    <div
                        className="prose max-w-none text-gray-800"
                        dangerouslySetInnerHTML={{ __html: product.description }}
                    />
                </section>
            )}

            {/* Related Products */}
            <Suspense fallback={<p>Loading related products...</p>}>
                <RelatedProducts currentId={product.id} />
            </Suspense>
        </div>
    );
}

// ---------------------------
// 🧱 Static Params
// ---------------------------
export async function generateStaticParams() {
    const { products = [] } = await getMagentoProducts(1, 20);
    return products.map((p) => ({ slug: p.urlKey }));
}
