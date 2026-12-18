import { useNavigate } from "react-router"
import { AuthContext } from "../context/AuthContext"
import { useContext } from "react"

export const LoginPage = () => {

  const { login } = useContext(AuthContext)

  const navigate = useNavigate()

  const handleSubmit = () => {
    login({
      id: 25,
      name: 'Oliver',
      role: 'admin'
    })

    navigate('/dashboard')
  }

  return (
    <>

      <p>LoginPage</p>

      <button onClick={handleSubmit}>login</button>

    </>


  )
}
