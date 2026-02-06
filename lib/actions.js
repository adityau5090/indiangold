'use server';

import { revalidatePath } from 'next/cache';
import dbConnect from './db';
import Product from '@/models/Product';
// import { redirect } from 'next/navigation';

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

export async function createProduct(data){
    await dbConnect();
    try {
      const product = await Product.create(data);
        
      revalidatePath("/");

      return {
        success: true,
        message: "product created successfully",
        data: JSON.parse(JSON.stringify(product))
      }
    } catch (error) {
        console.log("Error creating product : ", error);
        return {
            success: false,
            message: "Failed to create product"
        }
    }
}

export async function deleteProduct(id){
    await dbConnect();
    try {
      const product = await Product.findByIdAndDelete(id)
        
        if(!product){
            return {
                success: false,
                message: "Can't find product"
            }
        }

        revalidatePath("/");
        // redirect("/");

      return {
        success: true,
        message: "product deleted successfully",
        data: JSON.parse(JSON.stringify(product))
      }
    } catch (error) {
        console.log("Error deleting product : ", error);
        return {
            success: false,
            message: "Failed to delete product"
        }
    }
}

export async function updateProduct(id, updates) {
  try {
    await dbConnect();

    const updated = await Product.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return { success: false, message: "Product not found" };
    }

    revalidatePath("/");
    revalidatePath(`/products/${id}`);

    return {
      success: true,
      data: JSON.parse(JSON.stringify(updated)),
    };

  } catch (error) {
    console.error("Update error:", error);
    return { success: false, message: "Failed to update product" };
  }
}

