import { Outlet } from "react-router"
import { Navegador } from "../../common/components/navegador/Navegador"


export const PrivateLayout = () => {
  return (
       <>

            <header>
                <h1>TIENDA - privado</h1>
            </header>

           <Navegador/>

            <main>

                <Outlet />

            </main>

            <footer>
                footer
            </footer>


        </>
  )
}
