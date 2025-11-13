// src/lib/magento/services.ts
import { magentoClient } from './client';
import { Product, ProductListResponse } from '@/lib/types/products';

// ---------------------------
// Types
// ---------------------------
interface MagentoProduct {
    id: number;
    name: string;
    sku: string;
    url_key: string;
    price?: {
        regularPrice?: {
            amount?: {
                value: number;
                currency: string;
            };
        };
    };
    image?: { url: string; label?: string } | null;
    description?: { html: string } | null;
    stock_status: 'IN_STOCK' | 'OUT_OF_STOCK';
    created_at: string;
}

interface MagentoProductsResponse {
    products: {
        items: MagentoProduct[];
        total_count: number;
        page_info: {
            current_page: number;
            page_size: number;
            total_pages: number;
        };
    };
}

// ---------------------------
// Helpers
// ---------------------------
function getProductImageUrl(imageData?: { url?: string; label?: string } | null): string {
    if (!imageData?.url) return '';

    let url = imageData.url;

    if (url.startsWith('/')) {
        url = `https://b2b.benuta.com${url}`;
    }

    if (!url.startsWith('http')) {
        console.warn('Invalid image URL:', url);
        return '';
    }

    return url;
}

function transformProduct(product: MagentoProduct): Product {
    return {
        id: String(product.id),
        name: product.name || 'Unnamed Product',
        description: product.description?.html || 'No description available',
        price: product.price?.regularPrice?.amount?.value || 0,
        currency: product.price?.regularPrice?.amount?.currency || 'EUR',
        image: getProductImageUrl(product.image),
        category: 'Uncategorized',
        inStock: product.stock_status === 'IN_STOCK',
        sku: product.sku,
        urlKey: product.url_key || '',
    };
}

// ---------------------------
// Fetch products with pagination
// ---------------------------
export async function getMagentoProducts(
    page = 1,
    pageSize = 50,
    search = '',
    sort = 'name_asc'
): Promise<ProductListResponse> {
    if (!magentoClient) {
        return {
            products: [],
            totalCount: 0,
            pageInfo: { hasNextPage: false, hasPreviousPage: false },
        };
    }

    // Determine sorting
    let sortInput: Record<string, 'ASC' | 'DESC'> = { name: 'ASC' };
    switch (sort) {
        case 'name_desc':
            sortInput = { name: 'DESC' };
            break;
        case 'price_asc':
            sortInput = { price: 'ASC' };
            break;
        case 'price_desc':
            sortInput = { price: 'DESC' };
            break;
        case 'newest':
            sortInput = { created_at: 'DESC' };
            break;
    }

    const query = `
      query GetProducts(
        $pageSize: Int
        $currentPage: Int
        $search: String
        $sort: ProductAttributeSortInput
      ) {
        products(
          search: $search
          pageSize: $pageSize
          currentPage: $currentPage
          sort: $sort
        ) {
          items {
            id
            name
            sku
            url_key
            price { regularPrice { amount { value currency } } }
            image { url label }
            description { html }
            stock_status
            created_at
          }
          total_count
          page_info {
            current_page
            page_size
            total_pages
          }
        }
      }
    `;

    try {
        const response: any = await magentoClient.request(query, {
            pageSize: Math.min(pageSize, 100),
            currentPage: page,
            search,
            sort: sortInput,
        });

        const products = response.products.items.map(transformProduct);

        return {
            products,
            totalCount: response.products.total_count,
            pageInfo: {
                hasNextPage: page < response.products.page_info.total_pages,
                hasPreviousPage: page > 1,
            },
        };
    } catch (error) {
        console.error('Error fetching products:', error);
        return {
            products: [],
            totalCount: 0,
            pageInfo: { hasNextPage: false, hasPreviousPage: false },
        };
    }
}

// ---------------------------
// Fetch single product by URL key
// ---------------------------
export async function getMagentoProductByUrlKey(urlKey: string): Promise<Product | null> {
    if (!magentoClient || !urlKey) return null;

    const query = `
    query GetProductByUrlKey($urlKey: String!) {
      products(filter: { url_key: { eq: $urlKey } }) {
        items {
          id
          name
          sku
          url_key
          price { regularPrice { amount { value currency } } }
          image { url label }
          description { html }
          stock_status
        }
      }
    }
  `;

    try {
        const variables = { urlKey };
        const response: MagentoProductsResponse = await magentoClient.request(query, variables);

        if (!response.products?.items?.length) return null;

        return transformProduct(response.products.items[0]);
    } catch (error) {
        console.error('Error fetching product by URL key:', error);
        return null;
    }
}

// ---------------------------
// Fetch categories (optional)
// ---------------------------
export async function getMagentoCategories(): Promise<Array<{ id: string; name: string; url_key: string }>> {
    if (!magentoClient) return [];

    const query = `
    query GetCategories {
      categoryList {
        id
        name
        url_key
      }
    }
  `;

    try {
        const response = await magentoClient.request<{ categoryList: Array<{ id: string; name: string; url_key: string }> }>(query);
        return response.categoryList || [];
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}