import { NavLink } from "react-router"
import './Navegador.css'
import { useContext } from "react"
import { AuthContext } from "../../../auth/context/AuthContext"
import { LogOut } from "../../../auth/components/logout/LogOut"

export const Navegador = () => {

    const { user, isLogged } = useContext(AuthContext)

    return (

        <nav>
            <ul>
                
                <li>
                    <NavLink to='/' className={(args) => {
                        return args.isActive ? 'activo' : ''
                    }} >

                        home

                    </NavLink>
                </li>


                {
                    !isLogged &&

                    <>
                        <li>
                            <NavLink to='/registro' className={(args) => {
                                return args.isActive ? 'activo' : ''
                            }} >

                                registro

                            </NavLink>
                        </li>

                        <li>
                            <NavLink to='/login' className={(args) => {
                                return args.isActive ? 'activo' : ''
                            }} >

                                login

                            </NavLink>
                        </li>
                    </>
                }


                {
                    isLogged &&

                    user.role == 'user' &&

                    <>
                        <li>
                            <NavLink to='/productos' className={(args) => {
                                return args.isActive ? 'activo' : ''
                            }} >

                                productos

                            </NavLink>
                        </li>

                        <li>
                            <NavLink to='/productos/tendencias' className={(args) => {
                                return args.isActive ? 'activo' : ''
                            }} >

                                tendencias

                            </NavLink>
                        </li>

                        <li>
                            <NavLink to='/productos/ofertas' className={(args) => {
                                return args.isActive ? 'activo' : ''
                            }} >

                                ofertas

                            </NavLink>
                        </li>
                    </>
                }


                {
                    isLogged &&

                    user.role == 'admin' &&

                    <>
                        <li>
                            <NavLink to='/dashboard' className={(args) => {
                                return args.isActive ? 'activo' : ''
                            }} >

                                dashboard

                            </NavLink>
                        </li>


                        <li>
                            <NavLink to='/perfil' className={(args) => {
                                return args.isActive ? 'activo' : ''
                            }} >

                                perfil

                            </NavLink>
                        </li>
                    </>
                }


                {
                    isLogged &&

                    <li  >

                        <LogOut />

                    </li>
                }

            </ul>
        </nav >
    )
}
