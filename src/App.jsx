import { useEffect, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Navegacion from './components/Navegacion'
import PiePagina from './components/PiePagina'
import Rutas from './components/routes/Rutas'
import useAutenticacion from './hooks/useAutenticacion'
import './App.css'

function Aplicacion() {
  const { usuario, registrar, iniciarSesion, cerrarSesion } = useAutenticacion()
  const [tema, setTema] = useState(() => (
    window.localStorage.getItem('taskflow-tema') === 'oscuro' ? 'oscuro' : 'claro'
  ))

  useEffect(() => {
    document.documentElement.dataset.theme = tema
    window.localStorage.setItem('taskflow-tema', tema)
  }, [tema])

  return (
    <BrowserRouter>
      <div className="d-flex min-vh-100 flex-column">
        <a
          className="visually-hidden-focusable position-absolute top-0 start-0 z-3 rounded bg-body p-3"
          href="#contenido"
        >
          Saltar al contenido principal
        </a>

        <Navegacion
          usuario={usuario}
          onCerrarSesion={cerrarSesion}
          tema={tema}
          onCambiarTema={() => setTema((actual) => (
            actual === 'oscuro' ? 'claro' : 'oscuro'
          ))}
        />

        <main id="contenido" className="flex-grow-1" tabIndex={-1}>
          <Rutas
            usuario={usuario}
            registrar={registrar}
            iniciarSesion={iniciarSesion}
          />
        </main>

        <PiePagina nombreProyecto="TaskFlow" />
      </div>
    </BrowserRouter>
  )
}

export default Aplicacion