
import Inicio from '../components/Inicio'
import MetadatosSEO from '../components/MetadatosSEO'

function InicioPage({ usuario }) {
  return (
    <>
      <MetadatosSEO
        titulo="TaskFlow | Organizador de tareas"
        descripcion="Organizá tus tareas, establecé prioridades y seguí tu progreso con TaskFlow."
      />
      <Inicio
        titulo="Tus tareas, claras. Tu día, bajo control."
        descripcion="Organizá tus pendientes, definí prioridades y reconocé todo lo que vas logrando."
        usuario={usuario}
      />
    </>
  )
}

export default InicioPage
