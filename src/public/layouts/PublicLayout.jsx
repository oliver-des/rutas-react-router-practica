import { Outlet } from "react-router"
import { Navegador } from "../../common/components/navegador/Navegador"


export const PublicLayout = () => {

    return (
        <>

            <header>
                <h1>TIENDA - publico</h1>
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
