import { useState } from "react"

export const useFetch = () => {

    /* Importamos variab */
    const { VITE_URL_BASE } = import.meta.env

    const [data, setData] = useState(null)
    const [isError, setIsError] = useState(false)
    const [isLoading, setIsLoading] = useState(false)


    const consulta = async (query, options = {}) => {

        setIsLoading(true)
        setIsError(false)

        try {
            const response = await fetch('http://localhost:3001/api/v1/productos')
            //const response = await fetch(`${VITE_URL_BASE}${query}`, options)

            console.log(response)

            if (!response.ok) {
                throw new Error(`Error: ${response.status}`)
            }

            const result = await response.json()
            console.log(result)
            setData(result)
            
            return result

        } catch (error) {
            console.error(error)
            setIsError(true)
            setData(null)

            throw error
       
        } finally {
            setIsLoading(false)
        }
    }

    return {
        data,
        isLoading,
        isError,
        consulta
    }

}
