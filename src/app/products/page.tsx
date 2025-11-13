// src/app/products/page.tsx
import { ProductsClient } from './ProductsClient';
import { getMagentoProducts } from '@/lib/magento/services';

export const revalidate = 300; // ISR 5 minutes

export default async function ProductsPage() {
    const productsResponse = await getMagentoProducts(1, 100);

    return (
        <ProductsClient
            initialProducts={productsResponse.products}
            initialHasMore={productsResponse.pageInfo.hasNextPage}
            initialSearch=""
            initialSort="name_asc"
        />
    );
}
