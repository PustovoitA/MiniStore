import {ProductCart} from "@/components/ProductCart"
import { Pagination } from "./Pagination"
import type { Product } from "@/types/Product"


// Временная заглушка, подгони поля под свой тип Product
const mockProducts = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: 100 * (i + 1),
  discount: 0,
  image: "https://placehold.co/300x400",
})) as unknown as Product[]


const ProdBar = () => {
  return (
    <section className="flex-1 min-w-0">
      <div className="flex items-center justify-between mb-4 text-[12px] md:text-[13px] text-gray-400 font-[Jost]">
        <p>Showing 1–9 of 55 results</p>
        <p className="cursor-pointer">Default sorting</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3 md:gap-x-6 gap-y-6 md:gap-y-10 max-sm:[&_.inf0_block]:text-[14px] max-sm:[&_.inf0_block]:gap-2">
        {mockProducts.map((item) => (
          <ProductCart key={item.id} item={item} />
        ))}
      </div>

      <Pagination />
    </section>
    )
}
export default ProdBar
