import { ChevronLeft, ChevronRight } from "lucide-react"

export const Pagination = () => {
  return (
    <nav className="flex items-center justify-center gap-2 md:gap-4 mt-8 md:mt-10 font-[Jost]">
      <button className="text-gray-300 cursor-pointer">
        <ChevronLeft size={28} />
      </button>

      <ul className="flex items-center gap-4 text-[13px]">
        <li className="text-gray-700 cursor-pointer">1</li>
        <li className="text-gray-300 cursor-pointer">2</li>
        <li className="text-gray-300 cursor-pointer">3</li>
      </ul>

      <button className="text-(--blue-color) cursor-pointer">
        <ChevronRight size={28} />
      </button>
    </nav>
  )
}
