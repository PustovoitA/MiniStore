import type { Product } from "@/types/Product";
import { useQuery } from "@tanstack/react-query";

export type ProductsResponse = {
    first: number;
    prev: number | null;
    next: number | null;
    last: number;
    pages: number;
    items: number;
    data: {products: Product[], total: number};
};

const BASE_URL = import.meta.env.VITE_API_URL;

const getPhonesOrWatches = async (type: string, page: number, limit: number): Promise<{products: Product[], total:number}> => {
    const response = await fetch(`${BASE_URL}/products?type=${type}&_page=${page}&_limit=${limit}`);
    if (!response.ok) {
        throw new Error(`Something not ok with response: ${response.status}`);
    }
    return await response.json();
}

export const usePhonesOrWatches = (type: string, page: number, limit: number) => {
    return useQuery({
        queryKey: ["products", type, page],
        queryFn: () => getPhonesOrWatches(type, page, limit),
        placeholderData: (previousData) => previousData,
    })
}