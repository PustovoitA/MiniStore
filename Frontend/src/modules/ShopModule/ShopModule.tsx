import ProdBar from "./components/ProdBar"
import SideBar from "./components/SideBar"

const ShopModule = () => {
  return <>
    <article className="container mt-10 lg:mt-20 flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
      <ProdBar />
      <SideBar />
    </article>
  </>
}
export default ShopModule
