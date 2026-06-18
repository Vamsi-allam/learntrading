import { useState } from 'react'
import './CandleNamesPage.css'
import dojiImage from '../assets/Dojicandle.png'
import dragonflyImage from '../assets/DragonflyDoji.png'
import gravestoneImage from '../assets/GravestoneDoji.png'
import longLeggedImage from '../assets/Long-leggedDoji.png'
import fourPriceImage from '../assets/Four-priceDoji.png'
import rickshawImage from '../assets/Rickshaw-Man.png'

const dojiFamily = [
  {
    name: 'Doji',
    type: 'doji',
    description: 'A candle where the open and close are nearly the same, showing indecision.',
  },
  {
    name: 'Dragonfly Doji',
    type: 'dragonfly',
    description: 'A Doji with a long lower wick that can hint at rejection from lower prices.',
  },
  {
    name: 'Gravestone Doji',
    type: 'gravestone',
    description: 'A Doji with a long upper wick that can signal rejection from higher prices.',
  },
  {
    name: 'Long-Legged Doji',
    type: 'longlegged',
    description: 'A Doji with long upper and lower wicks indicating high volatility with indecision.',
  },
  {
    name: 'Four-Price Doji',
    type: 'fourprice',
    description: 'All four prices (open, high, low, close) are the same — extremely rare and denotes equilibrium.',
  },
  {
    name: 'Rickshaw-Man',
    type: 'rickshaw',
    description: 'A Doji-like pattern with very small body and long wicks on both sides, indicating balance between bulls and bears.',
  },
]

function CandleImage({ type }) {
  const imageMap = {
    doji: dojiImage,
    dragonfly: dragonflyImage,
    gravestone: gravestoneImage,
    longlegged: longLeggedImage,
    fourprice: fourPriceImage,
    rickshaw: rickshawImage,
  }

  const altMap = {
    doji: 'Doji candle',
    dragonfly: 'Dragonfly Doji candle',
    gravestone: 'Gravestone Doji candle',
    longlegged: 'Long-Legged Doji candle',
    fourprice: 'Four-Price Doji candle',
    rickshaw: 'Rickshaw-Man candle',
  }

  const imageSrc = imageMap[type] || dojiImage
  const imageAlt = altMap[type] || 'Doji candle'

  return (
    <div className={`candle-image ${type}`}>
      <img className="candle-photo" src={imageSrc} alt={imageAlt} />
    </div>
  )
}

function CandleNamesPage() {
  const [selectedCandle, setSelectedCandle] = useState(null)

  function scrollToSection(id) {
    const el = document.getElementById(id)
    if (!el) return
    const header = document.querySelector('.top-bar')
    const headerHeight = header ? header.offsetHeight : 0
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 12
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <main className="page-shell">
      <header className="top-bar">
        <div className="brand">Candlestick Trading</div>
        <nav className="top-nav" aria-label="Primary">
          <div className="dropdown">
            <button
              type="button"
              className="dropdown-toggle"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Candlestick names
            </button>
            <div className="dropdown-menu" role="menu">
              <button type="button" role="menuitem" onClick={() => scrollToSection('doji-family')}>Doji family</button>
            </div>
          </div>
          <span>Patterns</span>
          <span>Concepts</span>
        </nav>
      </header>

      <section id="doji-family" className="family-section" aria-label="Doji family candles">
        <div className="section-title">
          <h1>Doji family</h1>
        </div>

        <div className="family-grid">
          {dojiFamily.map((candle) => (
            <article key={candle.name} className="family-card">
              <button
                  type="button"
                  className="candle-image-button"
                  onClick={() => setSelectedCandle(candle)}
                  aria-label={`Open details for ${candle.name}`}
                >
                  <CandleImage type={candle.type} />
                </button>
              <p>{candle.description}</p>
            </article>
          ))}
        </div>
      </section>

      {selectedCandle ? (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedCandle(null)}>
          <section
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="candle-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedCandle(null)}
              aria-label="Close popup"
            >
              ×
            </button>
            <CandleImage type={selectedCandle.type} />
            <h2 id="candle-modal-title">{selectedCandle.name}</h2>
            <p>{selectedCandle.description}</p>
          </section>
        </div>
      ) : null}
    </main>
  )
}

export default CandleNamesPage
