import { useState, type CSSProperties } from 'react'
import { categories, formatGs, menu, type Category } from '../data/menu.ts'
import Foto from './Foto.tsx'

// Una bebida y dos opciones de merienda para abrir la carta.
const destacados: { id: number; foto: string; alt: string }[] = [
  { id: 8, foto: 'chipa', alt: 'Dos chipas en rosca y una chipa alargada en un plato de cerámica, junto a una taza' },
  { id: 30, foto: 'mbeju', alt: 'Mbeju tostado en un plato de cerámica, con una taza de cocido adelante' },
  { id: 2, foto: 'preparacion', alt: 'Café con leche servido en una taza blanca con un dibujo en la espuma' },
]

export default function Menu() {
  const [active, setActive] = useState<Category>('cafe')
  const items = menu.filter((item) => item.category === active)

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <header className="menu__intro">
          <h2>La carta</h2>
          <p>Café, chipa y mbeju para la merienda. Los precios están en guaraníes.</p>
        </header>

        <ul className="destacados" aria-label="Destacados de la carta">
          {destacados.map((d) => {
            const item = menu.find((m) => m.id === d.id)!
            return (
              <li key={d.id} className="destacado">
                <div className="destacado__foto">
                  <Foto nombre={d.foto} alt={d.alt} ancho={640} alto={800} sizes="(max-width: 720px) 45vw, 30vw" />
                </div>
                <div className="destacado__texto">
                  <h3>{item.name}</h3>
                  <span className="destacado__precio">{formatGs(item.price)}</span>
                  <p>{item.description}{item.tag && <> {item.tag}</>}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="pizarra">
          <div className="tabs" role="tablist" aria-label="Categorías de la carta">
            {categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={active === c.id}
                aria-controls="menu-panel"
                className={active === c.id ? 'tab tab--active' : 'tab'}
                onClick={() => setActive(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          {/* key={active} vuelve a montar la lista para que la animación de entrada corra en cada cambio */}
          <div role="tabpanel" id="menu-panel" aria-labelledby={`tab-${active}`}>
            <ul key={active} className="menu-list">
              {items.map((item, i) => (
                <li key={item.id} className="menu-item" style={{ '--i': i } as CSSProperties}>
                  <div className="menu-item__line">
                    <h3>{item.name}</h3>
                    <span className="menu-item__dots" aria-hidden="true" />
                    <span className="menu-item__price">{formatGs(item.price)}</span>
                  </div>
                  <p>
                    {item.description}
                    {item.tag && <span className="menu-item__tag"> {item.tag}</span>}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
