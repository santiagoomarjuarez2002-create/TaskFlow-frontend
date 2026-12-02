
import Registro from '../components/Registro'
import MetadatosSEO from '../components/MetadatosSEO'

function RegistroPage({ onRegistrar }) {
  return (
    <>
      <MetadatosSEO
        titulo="Crear cuenta | TaskFlow"
        descripcion="Creá una cuenta en TaskFlow para empezar a organizar tus tareas."
      />
      <Registro onRegistrar={onRegistrar} />
    </>
  )
}

export default RegistroPage
