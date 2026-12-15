import { Outlet } from "react-router"

export const PrivateLayout = () => {
  return (
       <>

            <header>
                <h1>TIENDA - privado</h1>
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
