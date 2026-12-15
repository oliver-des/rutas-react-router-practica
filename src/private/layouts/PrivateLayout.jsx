import { Outlet } from "react-router"
import { Navegador } from "../../common/components/navegador/Navegador"


export const PrivateLayout = () => {
  return (
       <>

            <header>
                <h1>TIENDA - privado</h1>
                <Navegador/>
            </header>

            <main>

                <Outlet />

            </main>

            <footer>
                footer
            </footer>


        </>
  )
}
