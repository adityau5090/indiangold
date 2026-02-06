import { getProductById } from '@/lib/actions';
import Link from 'next/link';
import DeleteProductButton from '@/components/DeleteProductButton';
import UpdateProductButton from '@/components/UpdateProductButton';
import { currentUser } from '@clerk/nextjs/server';



export default async function ProductPage({ params }) {
    const { id } = await params; // Next.js 15 requires awaiting params
    const product = await getProductById(id);

    const user = currentUser();
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "ayus135os@gmail.com";

    const adminUser = user?.primaryEmailAddress?.emailAddress === ADMIN_EMAIL;
    // console.log(adminUser)


    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
                <Link href="/" className="text-blue-600 hover:text-blue-800 mt-4 inline-block">
                    Return Home
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">

                    {/* Image Gallery Section */}
                    <div className="bg-gray-100 p-8 flex flex-col items-center justify-center">
                        <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-white shadow-sm">
                            <img
                                src={product.images[0]}
                                alt={product.title}
                                className="w-full h-full object-contain p-4"
                            />
                        </div>
                        {product.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-4 w-full">
                                {product.images.map((img, idx) => (
                                    <div key={idx} className="aspect-square rounded-lg overflow-hidden border border-gray-200 bg-white">
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Details Section */}
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                        <div className="mb-4">
                            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold tracking-wide uppercase">
                                {product.category}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
                            {product.title}
                        </h1>
                        <p className="text-lg text-gray-500 font-medium mb-6">
                            {product.name}
                        </p>

                        <div className="text-3xl font-bold text-gray-900 mb-8">
                            ${product.price?.toFixed(2) || 'N/A'}
                        </div>

                        <div className="prose prose-blue text-gray-600 mb-10">
                            <h3 className="text-gray-900 font-bold text-lg mb-2">Description</h3>
                            <p className="leading-relaxed">{product.description}</p>
                        </div>

                        <div className="mt-auto">
                           {adminUser && <>
                             <UpdateProductButton product={product} />
                            <DeleteProductButton productId={product._id} />
                           </>}
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
