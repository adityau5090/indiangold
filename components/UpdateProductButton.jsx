"use client";

import { useState, useTransition } from "react";
import { updateProduct } from "@/lib/actions";

export default function UpdateProductButton({ product }) {
  const [isPending, startTransition] = useTransition();
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    title: product.title,
    description: product.description,
    price: product.price,
    category: product.category,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = () => {
    startTransition(async () => {
      const result = await updateProduct(product._id, formData);

      if (result.success) {
        alert("Updated successfully ✅");
        setIsEditing(false);
      } else {
        alert(result.message);
      }
    });
  };

  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        className="w-full mt-4 bg-yellow-500 text-white font-bold py-3 px-6 rounded-xl hover:bg-yellow-600 transition"
      >
        Update Product
      </button>
    );
  }

  return (
    <div className="mt-6 space-y-4 border-t pt-6 text-gray-800">
      <h3 className="font-bold">Edit Product</h3>

      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <input
        name="price"
        type="number"
        value={formData.price}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <div className="flex gap-2">
        <button
          onClick={handleUpdate}
          disabled={isPending}
          className="flex-1 bg-green-600 text-white py-2 rounded"
        >
          {isPending ? "Updating..." : "Save"}
        </button>

        <button
          onClick={() => setIsEditing(false)}
          className="flex-1 bg-gray-400 text-white py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
