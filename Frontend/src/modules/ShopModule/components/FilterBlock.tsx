interface Props {
  title: string
  items: string[]
  activeItem?: string
}

const FilterBlock = ({ title, items, activeItem }: Props) => {
  return (
    <div className="font-[Jost]">
      <h3 className="uppercase underline underline-offset-4 text-[18px] mb-4">
        {title}
      </h3>
      <ul className="flex flex-col gap-2 text-[15px]">
        {items.map((item) => (
          <li
            key={item}
            className={`cursor-pointer ${
              item === activeItem ? "text-(--blue-color)" : "text-gray-700"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
export default FilterBlock
