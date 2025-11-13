// src/app/products/ProductsClient.tsx
'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFiltersClient } from './ProductFiltersClient';
import { getMagentoProducts } from '@/lib/magento/services';
import type { Product } from '@/lib/types/products';

interface ProductsClientProps {
    initialProducts: Product[];
    initialHasMore: boolean;
    initialSearch: string;
    initialSort: string;
}

export function ProductsClient({
                                   initialProducts,
                                   initialHasMore,
                                   initialSearch,
                                   initialSort,
                               }: ProductsClientProps) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [hasMore, setHasMore] = useState(initialHasMore);
    const [loadingMore, setLoadingMore] = useState(false);
    const [searchTerm, setSearchTerm] = useState(initialSearch);
    const [sortBy, setSortBy] = useState(initialSort);
    const [currentPage, setCurrentPage] = useState(2);
    const loadingRef = useRef(false);

    // ---------------------------
    // Load more products
    // ---------------------------
    const loadMoreProducts = useCallback(async () => {
        if (loadingRef.current || !hasMore) return;
        try {
            loadingRef.current = true;
            setLoadingMore(true);

            const response = await getMagentoProducts(currentPage, 50, searchTerm, sortBy);
            if (response.products.length > 0) {
                setProducts(prev => [...prev, ...response.products]);
                setCurrentPage(prev => prev + 1);
                setHasMore(response.pageInfo.hasNextPage);
            } else setHasMore(false);
        } catch (err) {
            console.error('Error loading more products:', err);
        } finally {
            loadingRef.current = false;
            setLoadingMore(false);
        }
    }, [currentPage, hasMore, searchTerm, sortBy]);

    // ---------------------------
    // Infinite scroll observer
    // ---------------------------
    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore && !loadingMore) loadMoreProducts();
        }, { threshold: 1 });

        const sentinel = document.getElementById('scroll-sentinel');
        if (sentinel) observer.observe(sentinel);

        return () => { if (sentinel) observer.unobserve(sentinel); };
    }, [loadMoreProducts, hasMore, loadingMore]);

    // ---------------------------
    // Filter + Sort
    // ---------------------------
    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products;
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(term) ||
                p.description.toLowerCase().includes(term) ||
                p.sku.toLowerCase().includes(term)
            );
        }

        switch (sortBy) {
            case 'name_asc': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
            case 'name_desc': filtered.sort((a, b) => b.name.localeCompare(a.name)); break;
            case 'price_asc': filtered.sort((a, b) => a.price - b.price); break;
            case 'price_desc': filtered.sort((a, b) => b.price - a.price); break;
            case 'newest': filtered.sort((a, b) => b.id.localeCompare(a.id)); break;
        }

        return filtered;
    }, [products, searchTerm, sortBy]);

    return (
        <div className="container mx-auto px-4 py-8 space-y-6">
            <ProductFiltersClient
                searchTerm={searchTerm}
                sortBy={sortBy}
                onSearchChange={setSearchTerm}
                onSortChange={setSortBy}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredAndSortedProducts.map(p => (
                    <ProductCard key={`${p.id}-${p.sku}`} product={p} />
                ))}
            </div>

            <div id="scroll-sentinel" className="h-10" />

            {loadingMore && <p className="text-center py-4">Loading more products...</p>}

            {!loadingMore && hasMore && (
                <button
                    className="block mx-auto py-2 px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    onClick={loadMoreProducts}
                >
                    Load More
                </button>
            )}
        </div>
    );
}
