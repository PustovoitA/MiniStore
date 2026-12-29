import { blockScroling, unblockScroling } from "@/assets/blockScroling";
import { useEffect, useState } from "react"
import MobileList from "./MobileList";
import Toolbar from "./Toolbar";

const BurgerMenu = () => {
    const [menuIsOpen, setMenuIsOpen] = useState(false)
    const closeMenu = () => setMenuIsOpen(false)

    useEffect(() => {
        if (!menuIsOpen) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuIsOpen(false);
        }

        const desktop = window.matchMedia("(min-width: 64rem)");
        const onResize = () => { if (desktop.matches) setMenuIsOpen(false); }

        blockScroling();
        desktop.addEventListener("change", onResize);
        window.addEventListener("keydown", onKeyDown);

        return () => {
            unblockScroling();
            desktop.removeEventListener("change", onResize);
            window.removeEventListener("keydown", onKeyDown);
        }
    }, [menuIsOpen])

    return (<>
        <button type="button" aria-label="Open menu" aria-expanded={menuIsOpen}
            onClick={() => setMenuIsOpen(true)} className="flex cursor-pointer">
            <span className="material-symbols-outlined">menu</span>
        </button>

        <div
            onClick={closeMenu}
            className={`lg:hidden fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
                menuIsOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
        />

        <aside
            className={`lg:hidden fixed top-0 left-0 z-50 flex h-dvh w-[85%] max-w-90 flex-col bg-white transition-all duration-300 ease-in-out ${
                menuIsOpen ? "translate-x-0 visible" : "-translate-x-full invisible"
            }`}
        >
            <div className="flex justify-end border-b border-neutral-200 p-3.5">
                <button type="button" aria-label="Close menu" onClick={closeMenu} className="flex cursor-pointer">
                    <span className="material-symbols-outlined">close</span>
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto">
                <MobileList closer={closeMenu} />
            </nav>

            <div className="flex justify-center bg-neutral-100 py-4 sm:hidden">
                <Toolbar closer={closeMenu} />
            </div>
        </aside>
    </>)
}

export default BurgerMenu