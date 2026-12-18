import { useState } from "react"
import { AuthContext } from "./AuthContext"

export const AuthProvider = ({ children }) => {

    /*Para que al recargar la pagina no te eche de la ruta protegida, el valor inicial de user será lo que haya en local storage; Si no hay nada, null.*/
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user')
        return savedUser ? JSON.parse(savedUser) : null
    })

    /* Lo mismo para isLogged, valor inicial, dependerá de user. */
    const [isLogged, setIsLogged] = useState(Boolean(user))

    const register = (user) => {
        setUser(user)

        setIsLogged(true)
        
        localStorage.setItem('user', JSON.stringify(user))
    }

    const login = (user) => {
        setUser(user)

        setIsLogged(true)

        localStorage.setItem('user', JSON.stringify(user))
    }

    const logOut = () => {
        setUser(null)

        setIsLogged(false)

        localStorage.removeItem('user')
    }

    return (
        <AuthContext.Provider value={{ user, isLogged, register, login, logOut }}>
            {children}
        </AuthContext.Provider>
    )
}
