'use client';

interface ProductFiltersProps {
    searchTerm: string;
    sortBy: string;
    onSearchChange: (search: string) => void;
    onSortChange: (sort: string) => void;
    onClearFilters: () => void;
}

export function ProductFilters({
                                   searchTerm,
                                   sortBy,
                                   onSearchChange,
                                   onSortChange,
                                   onClearFilters,
                               }: ProductFiltersProps) {
    return (
        <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                {/* Search Input */}
                <div className="flex-1 max-w-md w-full">
                    <div className="relative">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder="Search products by name, description, or SKU..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => onSearchChange('')}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                </div>

                {/* Sort Options */}
                <div className="flex items-center gap-4">
                    <select
                        value={sortBy}
                        onChange={(e) => onSortChange(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="name_asc">Name: A-Z</option>
                        <option value="name_desc">Name: Z-A</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                        {/* Temporarily removed until we have proper creation dates */}
                        {/* <option value="newest">Newest First</option> */}
                    </select>

                    {/* Clear Filters Button */}
                    {(searchTerm || sortBy !== 'name_asc') && (
                        <button
                            onClick={onClearFilters}
                            className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                        >
                            Clear Filters
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}