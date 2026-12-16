import { useState } from "react"
import { AuthContext } from "./AuthContext"

export const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null)

    const [isLogged, setIsLogged] = useState(false)

    const register = (user) => {
        setUser(user)
        setIsLogged(true)
        console.log(user)
    }

    const login = (user) => {
        setUser(user)
        setIsLogged(true)
        console.log(user)
    }

    const logOut = () => {
        setUser(null)
        setIsLogged(false)
    }

  return (
    <AuthContext.Provider value={{user, isLogged, register, login, logOut}}>
        {children}
    </AuthContext.Provider>
  )
}
