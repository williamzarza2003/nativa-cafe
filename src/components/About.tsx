import Foto from './Foto.tsx'

export default function About() {
  return (
    <section id="nosotros" className="section about">
      <div className="container about__layout">
        <div className="about__texto">
          <h2>Café y merienda en Ciudad del Este</h2>
          <p className="about__lead">
            Nativa es una cafetería ficticia que diseñé para mostrar cómo se verían
            la carta y las reservas de un local chico del centro.
          </p>
          <p>En la carta hay café, chipa en rosca, mbeju y cocido quemado.</p>
        </div>
        <figure className="about__foto">
          <Foto nombre="mesa-nativa" alt="Una taza de café y chipas en una mesa de madera frente a la barra" ancho={1200} alto={800} sizes="(max-width: 900px) 100vw, 50vw" />
          <figcaption>Imagen ilustrativa de la cafetería.</figcaption>
        </figure>
      </div>
    </section>
  )
}
