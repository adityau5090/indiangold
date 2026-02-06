"use client";

import { useTransition } from "react";
import { deleteProduct } from "@/lib/actions";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function DeleteProductButton({ productId }) {

    const router = useRouter();

    // console.log("DeleteProductButton rendered with productId:", productId);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    const confirmDelete = confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    startTransition(async () => {
      const result = await deleteProduct(productId);
    //   console.log("Delete product result:", result);
    if(result.success){
        toast.success("Product deleted successfully ✅");
        router.push("/")
    }});
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="w-full mt-4 bg-red-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-red-700 transition disabled:opacity-50"
    >
      {isPending ? "Deleting..." : "Delete Product"}
    </button>
  );
}
