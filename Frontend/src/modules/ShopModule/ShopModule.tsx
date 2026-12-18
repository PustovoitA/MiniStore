import ProdBar from "./components/ProdBar"
import SideBar from "./components/SideBar"

const ShopModule = () => {
  return <>
    <article className="container mt-20 flex items-start">
      <ProdBar/>
      <SideBar/>
    </article>
  </>
}
export default ShopModule
