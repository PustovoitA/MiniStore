import { useEffect, useState } from "react"

import type { SelectProps } from "../types/InputTypes"
import { useDebounce } from "@/hooks/useDebounce";

const Select = ({name, register, options, placeholder, errorMassage, formStateError, setValue, width, required}: SelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [renderOptions, setRenderOptions] = useState(options);

    useEffect(() => {
        setValue(name, "");
    },[])

    const handleSelect = (value: string) => {
        setValue(name, value, { shouldValidate: true });
        const input = document.querySelector(`input[name="${name}"]`) as HTMLInputElement
        input?.blur()
    }

    const serchStore = (value: string) => {
        if (value === "") {
            setRenderOptions(options)
            return
        }
        const newOptions = options.filter((el) => el.label.toLowerCase().includes(value.toLowerCase()))
        setRenderOptions(newOptions)
    }
    const debounceSerch = useDebounce(serchStore, 300);

    return (
      <div className="flex flex-col">
        <div className="relative" style={{ width }}>
          <input
            onFocus={() => setIsOpen(true)}
            onInput={(e) => debounceSerch(e.currentTarget.value)}
            className="w-full border border-(--border) px-5.5 py-3.75 bg-(--white-color) outline-0 appearance-none cursor-pointer"
            placeholder={placeholder}
            autoComplete="off"
            {...register(name, {
              required: required,
              validate: (value) => {
                if (!value) return true
                return options.some((el) => el.label.toLowerCase().includes(value.toLowerCase())) || errorMassage
              },
              onBlur: () => setIsOpen(false)
            })}
          />

          <div className="flex items-center justify-center bg-(--grey-light-color) rounded-full w-[30px] h-[30px] cursor-pointer absolute right-3 top-1/2 -translate-y-1/2">
            <span className={`material-symbols-outlined transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
              keyboard_arrow_down
            </span>
          </div>

          {isOpen ? (
            <ul className="list-none absolute top-full left-0 z-10 w-full max-h-[200px] overflow-y-auto border border-(--border) bg-white">
              {renderOptions.map(el => (
                <li
                  key={el.value}
                  onMouseDown={(e) => { e.preventDefault(); handleSelect(el.label) }}
                  className="p-1 w-full cursor-pointer hover:bg-(--grey-light-color)"
                >
                  {el.label}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {formStateError?.errors[name]?.message ? (
          <span className="ml-3.75 text-red-600">
            {formStateError.errors[name]?.message as string}
          </span>
        ) : null}
      </div>
    )
}

export default Select
