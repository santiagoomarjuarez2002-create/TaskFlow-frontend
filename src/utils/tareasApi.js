import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL
const TITULOS_TAREAS = {
  1: 'Ordenar el escritorio',
  2: 'Leer 10 páginas',
  3: 'Enviar un correo pendiente',
  4: 'Preparar la lista de compras',
  5: 'Repasar una lección',
}

export async function obtenerTareasDemo({ signal } = {}) {
  if (!API_URL) {
    throw new Error('Falta configurar VITE_API_URL en el archivo .env.')
  }

  const respuesta = await axios.get(API_URL, { signal })
  const datos = respuesta.data
  const formatoValido = Array.isArray(datos)
    && datos.every((tarea) => (
      tarea !== null
      && typeof tarea === 'object'
      && Number.isInteger(tarea.id)
      && tarea.id > 0
      && typeof tarea.title === 'string'
      && typeof tarea.completed === 'boolean'
    ))

  if (!formatoValido) {
    throw new Error('La API devolvió tareas con un formato inesperado.')
  }

  return datos.map((tarea) => ({
    id: `api-demo-${tarea.id}`,
    nombre: TITULOS_TAREAS[tarea.id] || `Tarea de ejemplo ${tarea.id}`,
    prioridad: 'media',
    fechaLimite: '',
    completada: tarea.completed,
    origen: 'api-demo',
  }))
}
