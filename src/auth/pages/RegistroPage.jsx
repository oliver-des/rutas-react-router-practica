import { useNavigate } from "react-router"
import { AuthContext } from "../context/AuthContext"
import { useContext } from "react"

export const RegistroPage = () => {

  const { register } = useContext(AuthContext)

  const navigate = useNavigate()

  const handleClick = () => {
    register({
      name: 'Pepe',
      role: 'user'
    })

    navigate('/productos')
  }

  return (
    <>

      <p>RegistroPage</p>

      <button onClick={handleClick}>Register</button>

    </>
  )
}
