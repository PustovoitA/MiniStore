import BurgerMenu from "./components/BurgerMenu"
import List from "./components/List"
import Toolbar from "./components/Toolbar"

import { Logo } from "@ui/Logo"

const Header = () => {
    return (
        <header className="container flex items-center justify-between sm:grid sm:grid-cols-[1fr_auto_1fr] lg:flex px-3 sm:px-0 py-3.5">
            <div className="order-last sm:order-first justify-self-start lg:hidden">
                <BurgerMenu />
            </div>
            <Logo />
            <div className="hidden sm:flex justify-self-end lg:gap-25">
                <div className="hidden lg:block">
                    <List />
                </div>
                <Toolbar />
            </div>
        </header>
    )
}

export default Header