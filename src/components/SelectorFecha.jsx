import { useRef, useState } from 'react'
import Form from 'react-bootstrap/Form'

const diasSemana = ['lu', 'ma', 'mi', 'ju', 'vi', 'sa', 'do']

function fechaDesdeISO(valor) {
  if (!valor) {
    return null
  }

  const [anio, mes, dia] = valor.split('-').map(Number)
  return new Date(anio, mes - 1, dia)
}

function fechaAISO(fecha) {
  return [
    fecha.getFullYear(),
    String(fecha.getMonth() + 1).padStart(2, '0'),
    String(fecha.getDate()).padStart(2, '0'),
  ].join('-')
}

function SelectorFecha({ value, min, onChange, ...props }) {
  const inputRef = useRef(null)
  const saltarAperturaAlEnfocar = useRef(false)
  const [abierto, setAbierto] = useState(false)
  const [mesVisible, setMesVisible] = useState(() => fechaDesdeISO(value) || new Date())

  const anio = mesVisible.getFullYear()
  const mes = mesVisible.getMonth()
  const primerDia = new Date(anio, mes, 1)
  const inicioCalendario = new Date(anio, mes, 1 - ((primerDia.getDay() + 6) % 7))
  const dias = Array.from({ length: 42 }, (_, indice) => (
    new Date(inicioCalendario.getFullYear(), inicioCalendario.getMonth(), inicioCalendario.getDate() + indice)
  ))
  const seleccionada = fechaDesdeISO(value)

  function seleccionarFecha(fecha) {
    const inputTeniaFoco = document.activeElement === inputRef.current
    onChange(fechaAISO(fecha))
    setMesVisible(fecha)
    setAbierto(false)

    if (!inputTeniaFoco) {
      saltarAperturaAlEnfocar.current = true
      inputRef.current?.focus()
    }
  }

  function cambiarMes(cantidad) {
    setMesVisible(new Date(anio, mes + cantidad, 1))
  }

  function cerrarAlSalir(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setAbierto(false)
    }
  }

  return (
    <div
      className="selector-fecha"
      onMouseEnter={() => setAbierto(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) {
          setAbierto(false)
        }
      }}
      onBlur={cerrarAlSalir}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setAbierto(false)
        }
      }}
    >
      <Form.Control
        {...props}
        ref={inputRef}
        type="text"
        readOnly
        value={seleccionada ? seleccionada.toLocaleDateString('es-AR') : ''}
        placeholder="Seleccionar fecha"
        onClick={() => setAbierto(true)}
        onFocus={() => {
          if (saltarAperturaAlEnfocar.current) {
            saltarAperturaAlEnfocar.current = false
            return
          }
          setAbierto(true)
        }}
        aria-haspopup="dialog"
        aria-expanded={abierto}
        autoComplete="off"
      />

      {abierto && (
        <div className="calendario-fecha" role="dialog" aria-label="Elegir fecha">
          <div className="calendario-encabezado">
            <button
              type="button"
              className="calendario-navegacion"
              onClick={() => cambiarMes(-1)}
              aria-label="Mes anterior"
            >
              ‹
            </button>
            <strong>
              {mesVisible.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' })}
            </strong>
            <button
              type="button"
              className="calendario-navegacion"
              onClick={() => cambiarMes(1)}
              aria-label="Mes siguiente"
            >
              ›
            </button>
          </div>
          <div className="calendario-dias" role="grid">
            {diasSemana.map((dia) => (
              <span key={dia} className="calendario-dia-semana" role="columnheader">
                {dia}
              </span>
            ))}
            {dias.map((dia) => {
              const iso = fechaAISO(dia)
              const seleccionadaActual = value === iso
              const fueraDelMes = dia.getMonth() !== mes

              return (
                <button
                  key={iso}
                  type="button"
                  className={[
                    'calendario-dia',
                    fueraDelMes ? 'calendario-dia-externo' : '',
                    seleccionadaActual ? 'calendario-dia-seleccionado' : '',
                  ].filter(Boolean).join(' ')}
                  disabled={Boolean(min && iso < min)}
                  onClick={() => seleccionarFecha(dia)}
                  aria-label={dia.toLocaleDateString('es-AR', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                  aria-pressed={seleccionadaActual}
                  role="gridcell"
                >
                  {dia.getDate()}
                </button>
              )
            })}
          </div>
          {value && (
            <button
              type="button"
              className="calendario-limpiar"
              onClick={() => {
                onChange('')
                setAbierto(false)
              }}
            >
              Quitar fecha
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default SelectorFecha
