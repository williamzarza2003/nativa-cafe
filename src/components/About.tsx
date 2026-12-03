import Foto from './Foto.tsx'

export default function About() {
  return (
    <section id="nosotros" className="section about">
      <div className="container about__layout">
        <div className="about__texto">
          <h2>Café a la mañana, merienda a la tarde</h2>
          <p className="about__lead">
            Tostamos el café acá mismo. Para la merienda hay chipa en rosca,
            mbeju y cocido quemado.
          </p>
          <p>¿Trajiste tu termo? Te lo cargamos con hielo para el tereré, sin cobrarte.</p>
        </div>
        <figure className="about__foto">
          <Foto nombre="mesa-nativa" alt="Una taza de café y chipas en una mesa de madera frente a la barra" ancho={1200} alto={800} sizes="(max-width: 900px) 100vw, 50vw" />
          <figcaption>Imagen generada para la demo: el local no existe.</figcaption>
        </figure>
      </div>
    </section>
  )
}
