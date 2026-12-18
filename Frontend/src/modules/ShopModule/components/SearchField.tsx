import { Search } from "lucide-react"

const SearchField = () => {
  return (
    <div className="flex shadow-md">
      <input
        type="text"
        placeholder="Search"
        className="flex-1 min-w-0 px-4 py-3 text-[15px] outline-none font-[Jost]"
      />
      <button className="bg-[#222] text-white px-4 cursor-pointer">
        <Search size={16} />
      </button>
    </div>
  )
}
export default SearchField
