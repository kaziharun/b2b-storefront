import Link from 'next/link';
import { Product } from '@/lib/types/products';
import { formatPrice } from '@/lib/utils';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    // Ensure image URL is properly formatted
    const productImage = product.image?.startsWith('/')
        ? `https://b2b.benuta.com${product.image}`
        : product.image;

    return (
        <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
            <div className="h-48 rounded-md mb-3 overflow-hidden">
                <ProductImage
                    src={productImage || ''}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-md"
                />
            </div>

            <div className="space-y-2">
                <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.name}</h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                    {product.description.replace(/<[^>]*>/g, '')}
                </p>
                <div className="flex items-center justify-between">
          <span className="font-bold text-gray-900">
            {formatPrice(product.price, product.currency)}
          </span>
                    <span className={`text-sm px-2 py-1 rounded ${
                        product.inStock
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                    }`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{product.category}</span>
                    <span className="font-mono">{product.sku}</span>
                </div>

                <Link
                    href={`/products/${product.urlKey}`}
                    className="w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition-colors block"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}