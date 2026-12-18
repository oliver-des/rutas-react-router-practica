import { Outlet } from "react-router"
import { useFetch } from "../../../common/hooks/useFetch"
import { ListaProductos } from "./ListaProductos"


export const ProductsPage = () => {


  return (
    <>

      <p>ProductsPage</p>

      <Outlet />
      
      <ListaProductos/>

    </>
  )
}
