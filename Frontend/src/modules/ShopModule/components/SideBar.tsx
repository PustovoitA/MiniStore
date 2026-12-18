import SearchField from "./SearchField"
import FilterBlock from "./FilterBlock"

const SideBar = () => {
  return (
    <aside className="w-65 shrink-0 flex flex-col gap-10">
      <SearchField />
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
    </aside>
  )
}
export default SideBar
