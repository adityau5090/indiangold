'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ProductCard({ product }) {
    const [isHovered, setIsHovered] = useState(false);

    // Ensure we have at least one image
    const images = product.images && product.images.length > 0
        ? product.images
        : ['https://via.placeholder.com/600x600?text=No+Image'];

    // For desktop toggle, we swap between the first and second image (or keep first if only one)
    const displayImage = isHovered && images.length > 1 ? images[1] : images[0];

    return (
        <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-[35vh] md:h-full mb-5">
            {/* Image Container */}
            <div
                className="relative aspect-square w-full overflow-hidden bg-gray-100"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Desktop View: Toggle Effect */}
                <Link href={`/product/${product._id}`} className="hidden md:block w-full h-full">
                    <img
                        src={displayImage}
                        alt={product.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                </Link>

                {/* Mobile View: Horizontal Scroll Snap */}
                <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory scrollbar-hide h-full w-full">
                    {images.map((img, idx) => (
                        <Link key={idx} href={`/product/${product._id}`} className="snap-center min-w-full h-full">
                            <img
                                src={img}
                                alt={`${product.title} - ${idx + 1}`}
                                className="h-full w-full object-cover object-center"
                            />
                        </Link>
                    ))}
                </div>

                {/* Badge Example (Optional) */}
                <div className="absolute top-2 right-2 bg-gray-800 backdrop-blur px-2 py-1 rounded-full text-xs font-semibold text-gray-100 shadow-sm">
                    {product.category}
                </div>
            </div>

            {/* Content */}
            <div className="px-4 py-1 flex flex-col flex-grow">
                <div className="mb-1">
                    <h3 className="text-sm font-medium text-blue-600 ">{product.name}</h3>
                    <Link href={`/product/${product._id}`}>
                        <h2 className="text-lg font-bold text-gray-900 line-clamp-1 hover:text-blue-600 transition-colors">
                            {product.title}
                        </h2>
                    </Link>
                </div>

                {/* Price & Action */}
                <div className="mt-auto flex items-center justify-between pt-1 border-t border-gray-50">
                    <p className="text-xl font-bold text-gray-900">
                        ₹{product.price ? product.price.toFixed(2) : 'N/A'}
                    </p>
                    <button className="bg-gray-900 text-white p-2 rounded-full hover:bg-blue-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
