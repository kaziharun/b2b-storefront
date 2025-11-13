import Link from 'next/link';
import { HeroBanner } from '@/components/contentful/HeroBanner';
import { getHeroBanner } from '@/lib/contentful/services';

export default async function HomePage() {
    // Fetch hero banner from Contentful
    const heroBanner = await getHeroBanner();

    return (
        <div className="space-y-12">
            {/* Contentful Hero Banner */}
            <HeroBanner data={heroBanner} />

            {/* Features Section */}
            <section className="grid md:grid-cols-3 gap-8 py-12">
                <div className="text-center space-y-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
                        <span className="text-blue-600 font-bold">🚚</span>
                    </div>
                    <h3 className="text-lg font-semibold">Fast Delivery</h3>
                    <p className="text-gray-600">Quick and reliable shipping for businesses</p>
                </div>

                <div className="text-center space-y-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
                        <span className="text-green-600 font-bold">💼</span>
                    </div>
                    <h3 className="text-lg font-semibold">B2B Focused</h3>
                    <p className="text-gray-600">Solutions designed for business needs</p>
                </div>

                <div className="text-center space-y-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                        <span className="text-purple-600 font-bold">⭐</span>
                    </div>
                    <h3 className="text-lg font-semibold">Quality Assured</h3>
                    <p className="text-gray-600">Premium products from trusted suppliers</p>
                </div>
            </section>

            {/* Additional Content Section */}
            <section className="bg-gray-50 rounded-2xl p-8 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Ready to Transform Your Business?
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto mb-6">
                    Join thousands of businesses that trust us for their essential supplies and equipment.
                </p>
                <Link
                    href="/products"
                    className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Explore All Products
                </Link>
            </section>
        </div>
    );
}