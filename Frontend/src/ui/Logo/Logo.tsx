import { useNavigate } from "react-router-dom"

const Logo = () => {
    const navigation = useNavigate();
    return(<>
        <label className="flex items-center gap-2.5 cursor-pointer" onClick={() => {navigation("/Home")}}>
            <img className="w-[30px] h-[30px] sm:w-[24px] h-[24px] md:w-[24px] h-[24px] lg:w-[30px] h-[30px]" src="favicon.svg" alt="" />
            <h1
            className="font-[Jost] text-3xl sm:text-2xl md:text-2xl lg:text-3xl">
                MiniStore
                <span className="text-(--blue-color)">.</span>
            </h1>
        </label>
        
        
    </>)
}

export default Logo