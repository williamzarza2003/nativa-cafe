import Nanduti from './Nanduti.tsx'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <h1>Café, chipa y mbeju en CDE</h1>
          <p className="hero__lead">
            Chipa caliente cada media hora y cocido quemado para la merienda.
          </p>
          <div className="hero__actions">
            <a href="#reservas" className="btn btn--sun">Probar una reserva</a>
            <a href="#menu" className="link-light">Ver la carta</a>
          </div>
        </div>
        <Nanduti className="hero__nanduti" />
      </div>
      <div className="hero__info">
        <ul className="container">
          <li><strong>Todos los días</strong> de 7 a 20 h</li>
          <li><strong>Centro de Ciudad del Este</strong></li>
          <li><strong>Local inventado</strong>, es una demo</li>
        </ul>
      </div>
    </section>
  )
}
