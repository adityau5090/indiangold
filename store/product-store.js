import { create } from "zustand";
import { devtools } from "zustand/middleware"

export const useProductStore = create(
    devtools(
        (set,get) => ({
            products: [],
            filter: "all",
            isLoading: false,

            setProducts: (products) => set({products}),

            addPRoduct: (product)=>set((state)=>({
                products: [product, ...state.products]
            })),

            updateProduct: (id,updates) => set((state)=> ({
                products:state.products.map((product) => (product.id == "id" ? {...product, ...updates} : product))
            })),

            removeProduct: (id) => set((state)=> ({
                products:state.products.filter((product) => product.id !== id)
            })),

            setFilter: (filter) => set({ filter }),

            setLoading: (isLoading) => set({ isLoading }),

        }),
        {name: "product-store"}
    )
)