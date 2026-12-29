import { useLocation, useNavigate } from "react-router-dom"

type Props = {
    closer?: () => void | undefined
}

const List = ({closer}: Props) =>{
    const navigate = useNavigate();

    const location = useLocation();

    const links = [
        { to: "/Home", label: "HOME" },
        { to: "/Shop", label: "SHOP" },
        { to: "/About", label: "ABOUT" },
        { to: "/Blog", label: "BLOGS" },
        { to: "/Contact", label: "CONTACT" },
    ]

    return(<>
        <ul className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-8 lg:gap-12 font-[Jost] text-black sm:text-[14px] md:text-[16px] unselectable">
            {links.map(({to, label}) => (
                <li
                key={to}
                onClick={() => {
                    navigate(to);
                    if(closer){
                        closer();
                    }
                }}
                className={`${location.pathname === to ? "text-[#72AEC8]" : "text-black"} flex items-center hover:text-(--blue-color) cursor-pointer transition-colors tracking-widest`}
                >
                    {label}
                </li>
            ))}
        </ul>
    </>)
}

export default List