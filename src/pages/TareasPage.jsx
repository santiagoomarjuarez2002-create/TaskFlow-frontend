
import Tareas from '../components/Tareas'
import MetadatosSEO from '../components/MetadatosSEO'

function TareasPage({ usuario }) {
  return (
    <>
      <MetadatosSEO
        titulo="Mis tareas | TaskFlow"
        descripcion="Revisá, priorizá y actualizá tus tareas pendientes y completadas en TaskFlow."
      />
      <Tareas usuario={usuario} />
    </>
  )
}

export default TareasPage