import { NavLink } from "react-router"
import './Navegador.css'

export const Navegador = () => {



    return (

        <nav>

            <NavLink to='/' className={(args) => {
                return args.isActive ? 'activo' : ''
            }} >

                home

            </NavLink>


            <NavLink to='/productos' className={(args) => {
                return args.isActive ? 'activo' : ''
            }} >

                productos

            </NavLink>


            <NavLink to='/login' className={(args) => {
                return args.isActive ? 'activo' : ''
            }} >

                login

            </NavLink>


             <NavLink to='/registro' className={(args) => {
                return args.isActive ? 'activo' : ''
            }} >

                registro

            </NavLink>

        </nav>
    )
}
