import ProductCard from '@/components/ProductCard';
import { getProducts, getAllCategories } from '@/lib/actions';

export const dynamic = 'force-dynamic';

export default async function CategoryPage() {
    const products = await getProducts();
    const categories = await getAllCategories();

    // Group products locally for display (or we could fetch by category specifically)
    const productsByCategory = {};
    categories.forEach(cat => {
        productsByCategory[cat] = products.filter(p => p.category === cat);
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Browse by Category</h1>

            {categories.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-500">No categories found.</p>
                </div>
            )}

            {categories.map((category) => (
                <div key={category} className="mb-16">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4">
                            {category}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {productsByCategory[category]?.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
