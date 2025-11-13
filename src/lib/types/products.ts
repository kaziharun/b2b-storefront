export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    currency: string;
    image: string;
    mediaGallery?: string[]; // Add this for multiple images
    category: string;
    inStock: boolean;
    sku: string;
    urlKey: string;
}

export interface ProductListResponse {
    products: Product[];
    totalCount: number;
    pageInfo: {
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}

export interface ProductFilters {
    category?: string;
    priceRange?: {
        min: number;
        max: number;
    };
    search?: string;
}

export type SortOption = 'name_asc' | 'name_desc' | 'price_asc' | 'price_desc';