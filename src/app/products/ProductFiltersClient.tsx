'use client';
import { useState, useEffect } from 'react';

interface ProductFiltersClientProps {
    searchTerm: string;
    sortBy: string;
    onSearchChange: (search: string) => void;
    onSortChange: (sort: string) => void;

}

export function ProductFiltersClient({
                                         searchTerm,
                                         sortBy,
                                         onSearchChange,
                                         onSortChange,
                                     }: ProductFiltersClientProps) {
    const [searchInput, setSearchInput] = useState(searchTerm);

    // Debounce search input
    useEffect(() => {
        const timeout = setTimeout(() => onSearchChange(searchInput), 300);
        return () => clearTimeout(timeout);
    }, [searchInput, onSearchChange]);

    return (
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            <input
                type="text"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                placeholder="Search products..."
                className="border rounded-lg px-4 py-2 w-full md:w-1/3"
            />

            <select
                value={sortBy}
                onChange={e => onSortChange(e.target.value)}
                className="border rounded-lg px-4 py-2 w-full md:w-1/4"
            >
                <option value="name_asc">Name: A → Z</option>
                <option value="name_desc">Name: Z → A</option>
                <option value="price_asc">Price: Low → High</option>
                <option value="price_desc">Price: High → Low</option>
                <option value="newest">Newest</option>
            </select>
        </div>
    );
}
