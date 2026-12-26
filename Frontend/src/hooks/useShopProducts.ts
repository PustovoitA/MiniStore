import type { Product } from "@/types/Product";
import { useQuery } from "@tanstack/react-query";

const BASE_URL = import.meta.env.VITE_API_URL;

const getShopProducts = async (): Promise<Product[] | undefined>=> {
  const response = await fetch(`${BASE_URL}/products`)

  if (!response.ok) {
    throw new Error(`Something not ok with response: ${response.status}`)
  }

  try {
    const data = await response.json();
    console.log(data);
    return data
  } catch (Error: any) {
    console.log(`Something not ok with json: ${Error.name}`);
  }
}

export const useShopProducts = () => {
  return useQuery({
    queryKey: ["shopProd"],
    queryFn: () => getShopProducts(),
    placeholderData: (previousData) => previousData,
  })
}
