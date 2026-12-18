import { Route, Routes } from "react-router"
import { PublicLayout } from "../public/layouts/PublicLayout"
import { HomePage } from "../public/pages/HomePage"
import { RegistroPage } from "../auth/pages/RegistroPage"
import { PrivateLayoutUser } from "../private/layouts/PrivateLayoutUser"
import { ProductsPage } from "../private/pages/products/ProductsPage"
import { FeaturedPage } from "../private/pages/products/FeaturedPage"
import { OffersPage } from "../private/pages/products/OffersPage"
import { PrivateLayoutAdmin } from "../private/layouts/PrivateLayoutAdmin"
import { DashboardPage } from "../private/pages/DashboardPage"
import { ProfilePage } from "../private/pages/ProfilePage"
import { useContext } from "react"
import { AuthContext } from "../auth/context/AuthContext"
import { LoginPage } from "../auth/pages/LoginPage"


export const AppRoutes = () => {

    const { user, isLogged } = useContext(AuthContext)

    return (
        <>
            <Routes>

                {/* === ZONA PÚBLICA === */}
                <Route element={<PublicLayout />} >

                    <Route path='/' element={<HomePage />} />
                    <Route path='/index' element={<HomePage />} />

                </Route>


                {!isLogged &&
                    <Route element={<PublicLayout />} >

                        <Route path='/login' element={<LoginPage />} />

                        <Route path='/registro' element={<RegistroPage />} /> 
                    </Route>
                }


                {/* === ZONA PRIVADA === */}

                {/* === ZONA PRIVADA === USER*/}
                {(isLogged && user.role == 'user') &&

                    <Route element={<PrivateLayoutUser />} >

                        <Route path='/productos' element={<ProductsPage />}>

                            <Route path='tendencias' element={<FeaturedPage />} />

                            <Route path='ofertas' element={<OffersPage />} />

                        </Route>

                    </Route>}


                {/* === ZONA PRIVADA === ADMIN */}
                {(isLogged && user.role == 'admin') &&

                    <Route element={<PrivateLayoutAdmin />} >

                        <Route path='/dashboard' element={<DashboardPage />} />


                        <Route path='/perfil' element={<ProfilePage />} />

                    </Route>}

            </Routes >
        </>
    )
}
