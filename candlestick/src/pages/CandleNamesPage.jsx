import { useState, useEffect } from 'react'
import './CandleNamesPage.css'
import dojiImage from '../assets/Dojicandle.png'
import dragonflyImage from '../assets/DragonflyDoji.png'
import gravestoneImage from '../assets/GravestoneDoji.png'
import longLeggedImage from '../assets/Long-leggedDoji.png'
import fourPriceImage from '../assets/Four-priceDoji.png'
import rickshawImage from '../assets/Rickshaw-Man.png'
import hammerImage from '../assets/Hammer.png'
import invertedHammerImage from '../assets/InvertedHammer.png'
import hangingManImage from '../assets/HangingMan.png'
import shootingStarImage from '../assets/Shooting-Star.png'
import bullishSpinningTopImage from '../assets/Bullish-Spinning-Top.png'
import bearishSpinningTopImage from '../assets/Bearish-Spinning-Top.png'
import bullishMarubozuImage from '../assets/Bullish-Marubozu.png'
import bearishMarubozuImage from '../assets/Bearish-Marubozu.png'
import openingMarubozuImage from '../assets/Opening-Marubozu.png'
import closingMarubozuImage from '../assets/Closing-Marubozu.png'
import longBullishImage from '../assets/Long-Bullish-Candle.png'
import longBearishImage from '../assets/Long-Bearish-Candle.png'
import shortBullishImage from '../assets/Short-Bullish-Candle.png'
import shortBearishImage from '../assets/Short-Bearish-Candle.png'
import highWaveImage from '../assets/High-Wave-Candle.png'
import umbrellaImage from '../assets/Umbrella-Candle.png'
import shavenHeadImage from '../assets/Shaven-Head-Candle.png'
import shavenBottomImage from '../assets/Shaven-Bottom-Candle.png'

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

const hammerFamily = [
  {
    name: 'Hammer',
    type: 'hammer',
    description: 'A bullish reversal pattern with a small body and long lower wick.',
  },
  {
    name: 'Inverted Hammer',
    type: 'invertedhammer',
    description: 'Looks like the hammer but upside down; can signal bullish reversal after a downtrend.',
  },
  {
    name: 'Hanging Man',
    type: 'hangingman',
    description: 'A bearish reversal that appears after an uptrend; looks like a hammer.',
  },
  {
    name: 'Shooting Star',
    type: 'shootingstar',
    description: 'A bearish reversal with a small body and long upper wick, often at market tops.',
  },
]

const marubozuFamily = [
  {
    name: 'Bullish Marubozu',
    type: 'bullishmarubozu',
    description: 'A strong bullish candle with no wicks, indicating buyers in control.',
  },
  {
    name: 'Bearish Marubozu',
    type: 'bearishmarubozu',
    description: 'A strong bearish candle with no wicks, indicating sellers in control.',
  },
  {
    name: 'Opening Marubozu',
    type: 'openingmarubozu',
    description: 'A candle with no wick at the open side, showing momentum that started at open.',
  },
  {
    name: 'Closing Marubozu',
    type: 'closingmarubozu',
    description: 'A candle with no wick at the close side, showing momentum that continued until close.',
  },
]

const spinningTopFamily = [
  {
    name: 'Bullish Spinning Top',
    type: 'bullishspinningtop',
    description: 'Small body with wicks on both sides; indicates indecision but can be bullish in context.',
  },
  {
    name: 'Bearish Spinning Top',
    type: 'bearishspinningtop',
    description: 'Small-bodied candle with upper and lower wicks; indicates indecision, bearish in context.',
  },
]

const singleCandles = [
  {
    name: 'Long Bullish Candle',
    type: 'longbullish',
    description: 'A long-bodied bullish candle indicating strong buying pressure during the period.',
  },
  {
    name: 'Long Bearish Candle',
    type: 'longbearish',
    description: 'A long-bodied bearish candle indicating strong selling pressure during the period.',
  },
  {
    name: 'Short Bullish Candle',
    type: 'shortbullish',
    description: 'A short-bodied bullish candle indicating mild buying pressure.',
  },
  {
    name: 'Short Bearish Candle',
    type: 'shortbearish',
    description: 'A short-bodied bearish candle indicating mild selling pressure.',
  },
  {
    name: 'High Wave Candle',
    type: 'highwave',
    description: 'A candle with long upper and lower wicks and a small body, indicating volatility and indecision.',
  },
  {
    name: 'Umbrella Candle',
    type: 'umbrella',
    description: 'A candle with a long lower wick and small body near the top — can signal bullish reversal.',
  },
  {
    name: 'Shaven Head Candle',
    type: 'shavenhead',
    description: 'A candle with no upper wick, indicating strong continuation to the upside during the period.',
  },
  {
    name: 'Shaven Bottom Candle',
    type: 'shavenbottom',
    description: 'A candle with no lower wick, indicating strong continuation to the downside during the period.',
  },
]

const globalImageMap = {
  doji: dojiImage,
  dragonfly: dragonflyImage,
  gravestone: gravestoneImage,
  longlegged: longLeggedImage,
  fourprice: fourPriceImage,
  rickshaw: rickshawImage,
  hammer: hammerImage,
  invertedhammer: invertedHammerImage,
  hangingman: hangingManImage,
  shootingstar: shootingStarImage,
  bullishmarubozu: bullishMarubozuImage,
  bearishmarubozu: bearishMarubozuImage,
  openingmarubozu: openingMarubozuImage,
  closingmarubozu: closingMarubozuImage,
  bullishspinningtop: bullishSpinningTopImage,
  bearishspinningtop: bearishSpinningTopImage,
  longbullish: longBullishImage,
  longbearish: longBearishImage,
  shortbullish: shortBullishImage,
  shortbearish: shortBearishImage,
  highwave: highWaveImage,
  umbrella: umbrellaImage,
  shavenhead: shavenHeadImage,
  shavenbottom: shavenBottomImage,
}

function getImageSrc(type) {
  return globalImageMap[type] || dojiImage
}

function CandleImage({ type }) {
  const imageMap = {
    doji: dojiImage,
    dragonfly: dragonflyImage,
    gravestone: gravestoneImage,
    longlegged: longLeggedImage,
    fourprice: fourPriceImage,
    rickshaw: rickshawImage,
    hammer: hammerImage,
    invertedhammer: invertedHammerImage,
    hangingman: hangingManImage,
    shootingstar: shootingStarImage,
    bullishmarubozu: bullishMarubozuImage,
    bearishmarubozu: bearishMarubozuImage,
    openingmarubozu: openingMarubozuImage,
    closingmarubozu: closingMarubozuImage,
    bullishspinningtop: bullishSpinningTopImage,
    bearishspinningtop: bearishSpinningTopImage,
    longbullish: longBullishImage,
    longbearish: longBearishImage,
    shortbullish: shortBullishImage,
    shortbearish: shortBearishImage,
    highwave: highWaveImage,
    umbrella: umbrellaImage,
    shavenhead: shavenHeadImage,
    shavenbottom: shavenBottomImage,
  }

  const altMap = {
    doji: 'Doji candle',
    dragonfly: 'Dragonfly Doji candle',
    gravestone: 'Gravestone Doji candle',
    longlegged: 'Long-Legged Doji candle',
    fourprice: 'Four-Price Doji candle',
    rickshaw: 'Rickshaw-Man candle',
    hammer: 'Hammer candle',
    invertedhammer: 'Inverted Hammer candle',
    hangingman: 'Hanging Man candle',
    shootingstar: 'Shooting Star candle',
    bullishmarubozu: 'Bullish Marubozu candle',
    bearishmarubozu: 'Bearish Marubozu candle',
    openingmarubozu: 'Opening Marubozu candle',
    closingmarubozu: 'Closing Marubozu candle',
    bullishspinningtop: 'Bullish Spinning Top candle',
    bearishspinningtop: 'Bearish Spinning Top candle',
    longbullish: 'Long Bullish candle',
    longbearish: 'Long Bearish candle',
    shortbullish: 'Short Bullish candle',
    shortbearish: 'Short Bearish candle',
    highwave: 'High Wave candle',
    umbrella: 'Umbrella candle',
    shavenhead: 'Shaven Head candle',
    shavenbottom: 'Shaven Bottom candle',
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

  useEffect(() => {
    // when modal opens, ensure its scroll is at top so title/description are visible
    if (selectedCandle) {
      // defer to next tick so modal exists in DOM
      setTimeout(() => {
        const el = document.querySelector('.modal-card')
        if (el) el.scrollTop = 0
      }, 0)
    }
  }, [selectedCandle])

  useEffect(() => {
    // prevent background scrolling while modal open
    if (selectedCandle) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = prev }
    }
    return undefined
  }, [selectedCandle])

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
              <button type="button" role="menuitem" onClick={() => scrollToSection('hammer-family')}>Hammer family</button>
              <button type="button" role="menuitem" onClick={() => scrollToSection('marubozu-family')}>Marubozu family</button>
              <button type="button" role="menuitem" onClick={() => scrollToSection('spinningtop-family')}>Spinning Top family</button>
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
              <a
                className="download-icon"
                href={getImageSrc(candle.type)}
                download={`${candle.type}.png`}
                aria-label={`Download ${candle.name}`}
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 21H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <p>{candle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="hammer-family" className="family-section" aria-label="Hammer family candles">
        <div className="section-title">
          <h1>Hammer family</h1>
        </div>

        <div className="family-grid">
          {hammerFamily.map((candle) => (
            <article key={candle.name} className="family-card">
              <button
                  type="button"
                  className="candle-image-button"
                  onClick={() => setSelectedCandle(candle)}
                  aria-label={`Open details for ${candle.name}`}
                >
                  <CandleImage type={candle.type} />
                </button>
              <a
                className="download-icon"
                href={getImageSrc(candle.type)}
                download={`${candle.type}.png`}
                aria-label={`Download ${candle.name}`}
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 21H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <p>{candle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="marubozu-family" className="family-section" aria-label="Marubozu family candles">
        <div className="section-title">
          <h1>Marubozu family</h1>
        </div>

        <div className="family-grid">
          {marubozuFamily.map((candle) => (
            <article key={candle.name} className="family-card">
              <button
                  type="button"
                  className="candle-image-button"
                  onClick={() => setSelectedCandle(candle)}
                  aria-label={`Open details for ${candle.name}`}
                >
                  <CandleImage type={candle.type} />
                </button>
              <a
                className="download-icon"
                href={getImageSrc(candle.type)}
                download={`${candle.type}.png`}
                aria-label={`Download ${candle.name}`}
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 21H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <p>{candle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="spinningtop-family" className="family-section" aria-label="Spinning Top family candles">
        <div className="section-title">
          <h1>Spinning Top family</h1>
        </div>

        <div className="family-grid">
          {spinningTopFamily.map((candle) => (
            <article key={candle.name} className="family-card">
              <button
                  type="button"
                  className="candle-image-button"
                  onClick={() => setSelectedCandle(candle)}
                  aria-label={`Open details for ${candle.name}`}
                >
                  <CandleImage type={candle.type} />
                </button>
              <a
                className="download-icon"
                href={getImageSrc(candle.type)}
                download={`${candle.type}.png`}
                aria-label={`Download ${candle.name}`}
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 21H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <p>{candle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="single-candles" className="family-section" aria-label="Single candles">
        <div className="section-title">
          <h1>Single candles</h1>
        </div>

        <div className="family-grid">
          {singleCandles.map((candle) => (
            <article key={candle.name} className="family-card">
              <button
                type="button"
                className="candle-image-button"
                onClick={() => setSelectedCandle(candle)}
                aria-label={`Open details for ${candle.name}`}
              >
                <CandleImage type={candle.type} />
              </button>
              <a
                className="download-icon"
                href={getImageSrc(candle.type)}
                download={`${candle.type}.png`}
                aria-label={`Download ${candle.name}`}
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 21H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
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
