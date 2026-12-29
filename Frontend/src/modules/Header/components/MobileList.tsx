import { NavLink } from "react-router-dom"

type Props = {
    closer?: () => void
}

const links = [
    { to: "/Home", label: "HOME" },
    { to: "/Shop", label: "SHOP" },
    { to: "/About", label: "ABOUT" },
    { to: "/Blog", label: "BLOGS" },
    { to: "/Contact", label: "CONTACT" },
]

const MobileList = ({ closer }: Props) => {
    return (
        <ul className="font-[Jost] tracking-widest unselectable">
            {links.map(({ to, label }) => (
                <li key={to} className="border-b border-neutral-200">
                    <NavLink to={to} onClick={closer}
                        className={({ isActive }) =>
                            `flex items-center justify-between px-5 py-4 transition-colors hover:text-(--blue-color) ${
                                isActive ? "text-[#72AEC8]" : "text-black"
                            }`}>
                        {label}
                        <span className="material-symbols-outlined">chevron_right</span>
                    </NavLink>
                </li>
            ))}
        </ul>
    )
}

export default MobileList
