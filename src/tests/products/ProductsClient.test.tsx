// src/tests/products/ProductsClient.test.tsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ProductsClient } from '@/app/products/ProductsClient';
import type { Product } from '@/lib/types/products';

// ---------------------------
// Mock IntersectionObserver
// ---------------------------
beforeAll(() => {
    class IntersectionObserverMock {
        observe() {}
        unobserve() {}
        disconnect() {}
    }
    Object.defineProperty(window, 'IntersectionObserver', {
        writable: true,
        configurable: true,
        value: IntersectionObserverMock,
    });
});

// ---------------------------
// Mock getMagentoProducts if needed
// ---------------------------
jest.mock('@/lib/magento/services', () => ({
    getMagentoProducts: jest.fn().mockResolvedValue({
        products: [],
        totalCount: 0,
        pageInfo: { hasNextPage: false, hasPreviousPage: false },
    }),
}));

// ---------------------------
// Mock data
// ---------------------------
const mockProducts: Product[] = [
    {
        id: '1',
        name: 'Test Product 1',
        sku: 'TP1',
        description: 'Description for product 1',
        price: 100,
        currency: 'USD',
        image: 'https://b2b.benuta.com/placeholder.png',
        category: 'Test Category',
        inStock: true,
        urlKey: 'test-product-1',
    },
    {
        id: '2',
        name: 'Test Product 2',
        sku: 'TP2',
        description: 'Description for product 2',
        price: 200,
        currency: 'USD',
        image: 'https://b2b.benuta.com/placeholder.png',
        category: 'Test Category',
        inStock: false,
        urlKey: 'test-product-2',
    },
];

// ---------------------------
// Tests
// ---------------------------
describe('ProductsClient Component', () => {
    it('renders initial products', () => {
        render(
            <ProductsClient
                initialProducts={mockProducts}
                initialHasMore={true}
                initialSearch=""
                initialSort="name_asc"
            />
        );

        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
    });

    it('filters products by search', async () => {
        render(
            <ProductsClient
                initialProducts={mockProducts}
                initialHasMore={true}
                initialSearch=""
                initialSort="name_asc"
            />
        );

        const searchInput = screen.getByPlaceholderText('Search products...');
        fireEvent.change(searchInput, { target: { value: 'Product 1' } });

        await waitFor(() => {
            expect(screen.getByText('Test Product 1')).toBeInTheDocument();
            expect(screen.queryByText('Test Product 2')).not.toBeInTheDocument();
        });
    });

    it('sorts products by price descending', () => {
        render(
            <ProductsClient
                initialProducts={mockProducts}
                initialHasMore={true}
                initialSearch=""
                initialSort="price_desc"
            />
        );

        const productElements = screen.getAllByText(/Test Product/);
        expect(productElements[0]).toHaveTextContent('Test Product 2');
        expect(productElements[1]).toHaveTextContent('Test Product 1');
    });

    it('renders load more button when hasMore is true', () => {
        render(
            <ProductsClient
                initialProducts={mockProducts}
                initialHasMore={true}
                initialSearch=""
                initialSort="name_asc"
            />
        );

        const loadMoreButton = screen.getByText(/load more/i);
        expect(loadMoreButton).toBeInTheDocument();
    });

    it('does not render load more button when hasMore is false', () => {
        render(
            <ProductsClient
                initialProducts={mockProducts}
                initialHasMore={false}
                initialSearch=""
                initialSort="name_asc"
            />
        );

        const loadMoreButton = screen.queryByText(/load more/i);
        expect(loadMoreButton).not.toBeInTheDocument();
    });
});
