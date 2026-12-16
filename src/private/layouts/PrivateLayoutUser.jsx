import { Outlet } from "react-router"
import { Navegador } from "../../common/components/navegador/Navegador"
import '../../common/layouts/layout.css'

export const PrivateLayoutUser = () => {

    return (
        <>
            <header>
                <h1>TIENDA - privado - user</h1>
                <Navegador />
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
