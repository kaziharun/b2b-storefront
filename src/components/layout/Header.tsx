import Link from 'next/link';

export function Header() {
    return (
        <header className="border-b border-gray-200 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <Link href="/" className="text-xl font-bold text-gray-900">
                        B2B Store
                    </Link>

                    <nav className="flex items-center space-x-6">
                        <Link
                            href="/"
                            className="text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Home
                        </Link>
                        <Link
                            href="/products"
                            className="text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Products
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}