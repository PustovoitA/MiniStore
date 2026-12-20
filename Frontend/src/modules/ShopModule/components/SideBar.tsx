import { useState } from "react"
import SearchField from "./SearchField"
import FilterBlock from "./FilterBlock"

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <aside className="w-full lg:w-65 lg:shrink-0 order-first lg:order-0 flex flex-col gap-4 lg:gap-10">
      <SearchField />

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="lg:hidden self-start border border-gray-300 px-4 py-2 text-[14px] font-[Jost] uppercase cursor-pointer"
      >
        {isOpen ? "Hide filters" : "Filters"}
      </button>

      <div
        className={`${isOpen ? "grid" : "hidden"} grid-cols-2 gap-6 lg:flex lg:flex-col lg:gap-10`}
      >
        <FilterBlock
          title="Categories"
          items={["All", "Phones", "Accessories", "Tablets", "Watches"]}
          activeItem="All"
        />
        <FilterBlock title="Tags" items={["White", "Cheap", "Mobile", "Modern"]} />
        <FilterBlock title="Brands" items={["Apple", "Samsung", "Green"]} />
        <FilterBlock
          title="Filter by price"
          items={["Less than $10", "$10- $20", "$20- $30", "$30- $40", "$40- $50"]}
        />
      </div>
    </aside>
  )
}
export default SideBar
