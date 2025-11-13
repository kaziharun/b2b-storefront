// Magento GraphQL Response Types
export interface MagentoCategory {
    id: string;
    name: string;
    url_key: string;
    url_path: string;
    product_count: number;
    level: number;
    children?: MagentoCategory[];
}

export interface MagentoPrice {
    regularPrice: {
        amount: {
            value: number;
            currency: string;
        };
    };
}

export interface MagentoImage {
    url: string;
    label: string;
}

export interface MagentoProduct {
    __typename: string;
    id: string;
    name: string;
    sku: string;
    url_key: string;
    price: MagentoPrice;
    image: MagentoImage;
    description: {
        html: string;
    };
    stock_status: string;
    media_gallery?: MagentoImage[];
    // For Configurable Products
    variants?: Array<{
        product: {
            sku: string;
            stock_status?: string;
            price?: MagentoPrice;
        };
    }>;
}

export interface MagentoProductsResponse {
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

export interface MagentoCategoriesResponse {
    categoryList: MagentoCategory[];
}