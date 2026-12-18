import ProdBar from "./components/ProdBar"
import SideBar from "./components/SideBar"

const ShopModule = () => {
  return <>
    <article className="container mt-20 flex items-start gap-10">
      <ProdBar />
      <SideBar />
    </article>
  </>
}
export default ShopModule
