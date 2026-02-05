'use server';

import dbConnect from './db';
import Product from '@/models/Product';

export async function getProducts(category) {
    await dbConnect();
    try {
        const query = category ? { category } : {};
        const products = await Product.find(query).lean();
        return JSON.parse(JSON.stringify(products));
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

export async function getProductById(id) {
    await dbConnect();
    try {
        const product = await Product.findById(id).lean();
        if (!product) return null;
        return JSON.parse(JSON.stringify(product));
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
}

export async function getAllCategories() {
    await dbConnect();
    try {
        const categories = await Product.distinct('category');
        return JSON.parse(JSON.stringify(categories));
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}
