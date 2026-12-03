import Nanduti from './Nanduti.tsx'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <h1>Café, chipa y mbeju en Ciudad del Este</h1>
          <p className="hero__lead">
            Una cafetería ficticia con carta en guaraníes y una demo de reservas.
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
          <li><strong>Proyecto de portafolio</strong></li>
        </ul>
      </div>
    </section>
  )
}
