import Link from "next/link";
import { getMagentoProducts } from "@/lib/magento/services";
import { formatPrice } from "@/lib/utils";
import { ProductImage } from "@/components/products/ProductImage";
import type { Product } from "@/lib/types/products";

interface RelatedProductsProps {
    currentId: string;
}

export default async function RelatedProducts({ currentId }: RelatedProductsProps) {
    const { products = [] } = await getMagentoProducts(1, 6);

    const related = products.filter((p: Product) => p.id !== currentId).slice(0, 3);

    if (!related.length) return null;

    return (
        <section className="border-t pt-10">
            <h2 className="text-2xl font-semibold mb-6">Related Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {related.map((item) => {
                    const img =
                        item.image?.startsWith("/")
                            ? `https://b2b.benuta.com${item.image}`
                            : item.image || "/placeholder.png";

                    return (
                        <Link
                            key={item.id}
                            href={`/products/${item.urlKey}`}
                            className="group border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
                        >
                            <div className="h-48 mb-3 overflow-hidden rounded-md">
                                <ProductImage
                                    src={img}
                                    alt={item.name}
                                    className="w-full h-full object-cover rounded-md group-hover:scale-105 transition-transform"
                                />
                            </div>

                            <h3 className="font-semibold mb-1 line-clamp-1">{item.name}</h3>
                            <p className="text-blue-600 font-semibold">
                                {formatPrice(item.price, item.currency)}
                            </p>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
