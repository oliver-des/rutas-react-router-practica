import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import { useNavigate } from "react-router"

export const LogOut = () => {

    const { logOut } = useContext(AuthContext)

    const navigate = useNavigate()

    const handleClick = () => {
        logOut()
        navigate('/index')
        
    }

    return (

        <button onClick={handleClick}>log out</button>
    )
}
