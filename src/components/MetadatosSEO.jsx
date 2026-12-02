import { useEffect } from 'react'

function MetadatosSEO({ titulo, descripcion }) {
  useEffect(() => {
    document.title = titulo

    const metaDescripcion = document.querySelector('meta[name="description"]')
    if (!metaDescripcion) {
      throw new Error('No se encontró la etiqueta meta de descripción.')
    }

    metaDescripcion.setAttribute('content', descripcion)
  }, [titulo, descripcion])

  return null
}

export default MetadatosSEO
