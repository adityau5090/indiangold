import { createProduct } from "@/lib/actions";
import { useProductStore } from "@/store/product-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const productKeys = {
    all: ["product"],
    lists: ()=>[...productKeys.all, "list"]
}

export function useCreateProduct(){
    const queryClient = useQueryClient();

    const addProduct = useProductStore((state) => state.addProduct)

    return useMutation({
        mutationFn: (data)=> createProduct(data),
        onSuccess: (result) => {
            if(result.success){
                addProduct(result.data)

                queryClient.invalidateQueries({ queryKey: productKeys.lists() })
            }
        }
    })
}

