import { useEffect } from "react"
import { useFetch } from "../../../common/hooks/useFetch"


//RECIBIR TODOS LOS PRODUCTOS.
const query = '/productos'

const options = {

    method: 'GET'

}

export const ListaProductos = () => {

    const { data: productos, isError, isLoading, consulta } = useFetch()

    useEffect(() => {
        consulta(query, options)
            .catch((error) => { return error }
            )
    }, [])


    return (
        <>
            {
                !isLoading && isError && (
                    <p>Error al cargar productos.</p>
                )
            }

            {
                isLoading && !isError && (
                    <p>Cargando productos...</p>
                )
            }

            {
                !isLoading && !isError && !productos && (
                    <p>No hay productos.</p>
                )
            }

            {
                !isLoading && !isError && productos &&
                <ul>
                    {
                        productos.data.map(({ producto, descripcion, id }) => {
                            return (

                                <li key={id}>

                                    <h3>{`Producto:`}</h3>
                                    <p>{producto}</p>

                                    <h4>{`Descripcion:`}</h4>
                                    <p>{descripcion}</p>

                                </li>


                            )
                        })
                    }
                </ul>
            }


        </>
    )
}
