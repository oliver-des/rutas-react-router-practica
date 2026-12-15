import { Outlet } from "react-router"

export const PublicLayout = () => {

    return (
        <>

            <header>
                <h1>TIENDA - publico</h1>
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
