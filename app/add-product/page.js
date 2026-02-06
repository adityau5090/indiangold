"use client";

import { useEffect, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createProduct } from "@/lib/actions";
import { createProductSchema } from "@/validation/product-validation";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function AddProductPage() {

  const router = useRouter();
  const { user, isLoaded } = useUser();

  const currentUser = user?.emailAddresses[0]?.emailAddress;

  // console.log(currentUser);
  const ADMIN_EMAIL = "indiangoldhealthcare@gmail.com" || "ayus135os@gmail.com"
  // console.log(ADMIN_EMAIL)

  useEffect(() => {
    if(!isLoaded) return;

    if(!ADMIN_EMAIL.includes(currentUser)) {
      router.replace("/");
    }
  })
 


  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      title: "",
      description: "",
      name: "",
      category: "",
      price: "",
      images: [],
    },
  });

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);

    const base64Images = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          })
      )
    );

    form.setValue("images", base64Images);
  };

  const onSubmit = (data) => {
    startTransition(async () => {
      const result = await createProduct(data);

      if (result.success) {
        form.reset();
        alert("Product created successfully ✅");
      } else {
        alert(result.message);
      }
    });
  };

    return (

        <div className="max-w-3xl mx-auto px-4 py-10 text-gray-700">
  <h1 className="text-3xl font-bold text-gray-900 mb-8">
    Add New Product
  </h1>

  <form
    onSubmit={form.handleSubmit(onSubmit)}
    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6"
  >
    {/* Medicine Name + Category */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Medicine Name *
        </label>
        <input
          {...form.register("name")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="e.g. Paracetamol"
        />
        {form.formState.errors.name && (
          <p className="text-sm text-red-500 mt-1">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category *
        </label>
        <input
          {...form.register("category")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="e.g. Pain Relief"
        />
        {form.formState.errors.category && (
          <p className="text-sm text-red-500 mt-1">
            {form.formState.errors.category.message}
          </p>
        )}
      </div>
    </div>

    {/* Title */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Title *
      </label>
      <input
        {...form.register("title")}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        placeholder="Display title"
      />
      {form.formState.errors.title && (
        <p className="text-sm text-red-500 mt-1">
          {form.formState.errors.title.message}
        </p>
      )}
    </div>

    {/* Description */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Description *
      </label>
      <textarea
        {...form.register("description")}
        rows={4}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        placeholder="Detailed description..."
      />
      {form.formState.errors.description && (
        <p className="text-sm text-red-500 mt-1">
          {form.formState.errors.description.message}
        </p>
      )}
    </div>

    {/* Price */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Price ($) *
      </label>
      <input
        type="number"
        step="0.01"
        {...form.register("price")}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        placeholder="0.00"
      />
      {form.formState.errors.price && (
        <p className="text-sm text-red-500 mt-1">
          {form.formState.errors.price.message}
        </p>
      )}
    </div>

    <div className="space-y-4">
  <label className="block text-sm font-medium text-gray-700">
    Images (Max 3)
  </label>

  <input
    type="file"
    multiple
    accept="image/*"
    onChange={handleImageChange}
    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
  />

  {form.watch("images")?.length > 0 && (
    <div className="grid grid-cols-3 gap-4 mt-2">
      {form.watch("images").map((img, idx) => (
        <div
          key={idx}
          className="aspect-square rounded-lg overflow-hidden border"
        >
          <img
            src={img}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  )}

  {form.formState.errors.images && (
    <p className="text-sm text-red-500">
      {form.formState.errors.images.message}
    </p>
  )}
</div>


    {/* Submit Button */}
    <div className="pt-4">
      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
      >
       {isPending ? "Creating..." : "Add Product"}
      </button>
    </div>
  </form>
</div>

    );
}
