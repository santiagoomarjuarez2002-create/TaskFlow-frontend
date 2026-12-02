
import Login from '../components/Login'
import MetadatosSEO from '../components/MetadatosSEO'

function LoginPage({ onIniciarSesion }) {
  return (
    <>
      <MetadatosSEO
        titulo="Iniciar sesión | TaskFlow"
        descripcion="Iniciá sesión en TaskFlow para consultar y organizar tus tareas."
      />
      <Login onIniciarSesion={onIniciarSesion} />
    </>
  )
}

export default LoginPage
