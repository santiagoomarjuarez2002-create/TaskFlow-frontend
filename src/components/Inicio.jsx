import Container from 'react-bootstrap/Container'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import { Link } from 'react-router-dom'

const caracteristicas = [
  {
    numero: '01',
    titulo: 'Tus tareas, en orden',
    descripcion: 'Anotá tus pendientes y agregá una fecha límite para saber qué sigue.',
  },
  {
    numero: '02',
    titulo: 'Priorizá lo importante',
    descripcion: 'Elegí entre prioridad alta, media o baja y enfocá tu tiempo.',
  },
  {
    numero: '03',
    titulo: 'Visualizá tu avance',
    descripcion: 'Marcá lo que terminaste y consultá tu progreso de un vistazo.',
  },
]

const pasos = [
  {
    numero: '01',
    titulo: 'Anotá lo que tenés pendiente',
    descripcion: 'Agregá una tarea con un nombre claro.',
  },
  {
    numero: '02',
    titulo: 'Definí prioridad y fecha',
    descripcion: 'Organizá el trabajo según lo que necesita atención primero.',
  },
  {
    numero: '03',
    titulo: 'Marcá cada avance',
    descripcion: 'Actualizá el estado y mantené tu lista al día.',
  },
]

function Inicio({ titulo, descripcion, usuario }) {
  return (
    <>
      <section id="inicio" className="presentacion text-center">
        <Container>
          <p className="etiqueta-inicio mb-3">ORGANIZÁ TU DÍA CON CLARIDAD</p>
          <h1 className="display-4 fw-bold">{titulo}</h1>
          <p className="lead mb-4">{descripcion}</p>

          <div className="acciones-inicio">
            {usuario ? (
              <Button as={Link} to="/tareas" variant="primary" size="lg">
                Ir a mis tareas
              </Button>
            ) : (
              <>
                <Button as={Link} to="/registro" variant="primary" size="lg">
                  Empezar gratis
                </Button>
                <Button as={Link} to="/login" variant="outline-light" size="lg">
                  Iniciar sesión
                </Button>
              </>
            )}
          </div>
        </Container>
      </section>

      <section className="beneficios-inicio py-5" aria-labelledby="titulo-beneficios">
        <Container className="py-lg-4">
          <div className="texto-seccion-inicio text-center mx-auto mb-4 mb-lg-5">
            <p className="etiqueta-inicio mb-2">MENOS DESORDEN, MÁS AVANCE</p>
            <h2 id="titulo-beneficios" className="h1 mb-3">
              Todo lo que necesitás para organizarte
            </h2>
            <p className="text-body-secondary mb-0">
              Una lista clara te ayuda a decidir qué hacer y a reconocer lo que ya lograste.
            </p>
          </div>

          <Row className="g-4">
            {caracteristicas.map((caracteristica) => (
              <Col key={caracteristica.numero} xs={12} md={4}>
                <Card className="tarjeta-funcionalidad h-100">
                  <Card.Body className="p-4">
                    <span className="numero-funcionalidad" aria-hidden="true">
                      {caracteristica.numero}
                    </span>
                    <Card.Title as="h3" className="h5 mt-4">
                      {caracteristica.titulo}
                    </Card.Title>
                    <Card.Text className="mb-0">
                      {caracteristica.descripcion}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="como-funciona-inicio py-5" aria-labelledby="titulo-pasos">
        <Container className="py-lg-4">
          <Row className="align-items-center g-4 g-lg-5">
            <Col xs={12} lg={5}>
              <p className="etiqueta-inicio mb-2">SIMPLE DESDE EL PRIMER DÍA</p>
              <h2 id="titulo-pasos" className="h1 mb-3">
                De pendiente a hecho, paso a paso
              </h2>
              <p className="text-body-secondary mb-0">
                Empezá con una tarea pequeña y seguí avanzando a tu ritmo.
              </p>
            </Col>
            <Col xs={12} lg={7}>
              <ol className="pasos-inicio list-unstyled d-grid gap-3 mb-0">
                {pasos.map((paso) => (
                  <li key={paso.numero} className="paso-inicio d-flex gap-3 p-3 p-md-4">
                    <span className="numero-paso" aria-hidden="true">
                      {paso.numero}
                    </span>
                    <div>
                      <h3 className="h5 mb-1">{paso.titulo}</h3>
                      <p className="text-body-secondary mb-0">{paso.descripcion}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Col>
          </Row>
        </Container>
      </section>

      {!usuario && (
        <section className="cierre-inicio py-5">
          <Container>
            <div className="llamado-inicio d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 p-4 p-lg-5">
              <div>
                <h2 className="h3 mb-2">Tu próxima tarea puede empezar acá</h2>
                <p className="text-body-secondary mb-0">
                  Creá tu cuenta y armá una lista que te ayude a avanzar.
                </p>
              </div>
              <Button as={Link} to="/registro" variant="primary" size="lg">
                Crear cuenta
              </Button>
            </div>
          </Container>
        </section>
      )}
    </>
  )
}

export default Inicio
