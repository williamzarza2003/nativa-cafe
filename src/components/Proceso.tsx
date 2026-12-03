import { useState } from 'react'
import Foto from './Foto.tsx'

// Es una secuencia real, por eso va numerada
const pasos = [
  {
    titulo: 'Origen',
    texto: 'El café empieza en el fruto del cafeto. De ahí salen los granos que se secan antes de tostarlos.',
    foto: 'origen',
    // Las bayas maduras están arriba a la izquierda del centro
    encuadre: '40% 30%',
    alt: 'Ramas de cafeto con frutos verdes y rojos',
  },
  {
    titulo: 'Tostado',
    texto: 'Al tostarse, los granos cambian de color y ganan aroma. Después se enfrían antes de molerlos.',
    foto: 'tostado',
    encuadre: '50% 40%',
    alt: 'Granos recién tostados girando en el enfriador de la tostadora',
  },
  {
    titulo: 'En tu taza',
    texto: 'El café recién molido se prepara con agua caliente. Para servirlo con leche, se agrega la leche al final.',
    foto: 'preparacion',
    // La taza con el dibujo de la espuma está abajo a la derecha: en el marco 4:3 del celular se cortaba
    encuadre: '72% 90%',
    alt: 'Café con leche recién servido sobre una mesa de madera',
  },
]

/**
 * Una sola foto grande que cambia según el paso que se mira (mouse, foco o toque),
 * para no repetir otra grilla de tres fotos justo después de los destacados de la carta.
 * Los textos de los tres pasos están siempre visibles: solo cambia la imagen.
 */
export default function Proceso() {
  const [activo, setActivo] = useState(0)

  return (
    <section className="section proceso" aria-labelledby="titulo-proceso">
      <div className="container proceso__grilla">
        <div className="proceso__fotos" aria-live="polite">
          {pasos.map((p, i) => (
            <Foto
              key={p.foto}
              nombre={p.foto}
              alt={i === activo ? p.alt : ''}
              ancho={1200}
              alto={1500}
              sizes="(max-width: 720px) 92vw, 42vw"
              className={i === activo ? 'proceso__foto proceso__foto--activa' : 'proceso__foto'}
              encuadre={p.encuadre}
            />
          ))}
        </div>

        <div className="proceso__texto">
          <h2 id="titulo-proceso">Del grano a la taza</h2>
          <p className="proceso__bajada">Elegí un paso para ver la foto.</p>
          <ol className="pasos">
            {pasos.map((p, i) => (
              <li key={p.titulo} className={i === activo ? 'paso paso--activo' : 'paso'}>
                <button
                  type="button"
                  className="paso__boton"
                  aria-pressed={i === activo}
                  onClick={() => setActivo(i)}
                  onMouseEnter={() => setActivo(i)}
                  onFocus={() => setActivo(i)}
                >
                  <span className="paso__numero" aria-hidden="true">{i + 1}</span>
                  <span className="paso__cuerpo">
                    <span className="paso__titulo">{p.titulo}</span>
                    <span className="paso__detalle">{p.texto}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
