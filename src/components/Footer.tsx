export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__marca">
          <img src="/favicon.svg" alt="" width={56} height={56} loading="lazy" />
          <p className="footer__nombre">Nativa</p>
          <p className="footer__lema">Café de especialidad, chipa y cocido quemado en el centro de Ciudad del Este.</p>
        </div>

        <div className="footer__grid">
          <div>
            <h2 className="footer__titulo">Dónde</h2>
            <p>Zona de referencia: microcentro</p>
            <p>Ciudad del Este, Alto Paraná</p>
          </div>
          <div>
            <h2 className="footer__titulo">Cuándo</h2>
            <p>Todos los días, de 7 a 20 h</p>
            <p>Feriados incluidos</p>
          </div>
        </div>

        <div className="footer__pie">
          <p>© {new Date().getFullYear()} Nativa Café. Negocio ficticio, demo de portafolio.</p>
          <p>
            Diseño y desarrollo de{' '}
            <a href="https://github.com/williamzarza2003" target="_blank" rel="noreferrer">William Zarza</a>.
            Fotos de Unsplash y Wikimedia Commons. Imagen del local generada para la demo.
          </p>
        </div>
      </div>
    </footer>
  )
}
