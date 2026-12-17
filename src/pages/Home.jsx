import Garment from '../components/Garment.jsx'
import { findPiece } from '../lib/catalog.js'

const RAIL = ['waxed-trucker-jacket-olive', 'oxford-shirt-white', 'straight-jeans-dark-indigo', 'flannel-shirt-rust', 'wool-topcoat-camel',
  'merino-crewneck-gray', 'chinos-khaki', 'chambray-shirt-blue', 'soft-blazer-navy', 'pocket-tee-olive'].map(findPiece)

export default function Home({ hasOutfits }) {
  return (
    <>
      <section className="hero">
        <svg className="hero-rail" viewBox="0 0 1010 168" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
          <rect className="bar" x="-10" y="10" width="1030" height="7" rx="3.5" />
          <svg y="11" width="1010" height="150" viewBox="0 0 1010 150">{RAIL.map((piece, i) => <Garment key={piece.id} piece={piece} x={i * 99} />)}</svg>
        </svg>
        <div className="wrap">
          <h1 tabIndex={-1}>Men’s outfits, already put together</h1>
          <p className="lead">Answer four quick questions and get three complete outfits for your weather, your colors and your budget.</p>
          <div className="actions">
            <a className="button" href="#quiz">{hasOutfits ? 'Change my answers' : 'Get my outfits'}</a>
            {hasOutfits && <a className="button secondary" href="#outfits">See my outfits</a>}
          </div>
        </div>
      </section>
      <div className="wrap wide stack">
        <section className="pair">
          <div>
            <h2>Swap what you don’t like</h2>
            <p>Trade any piece for another. The outfit still works together and stays in your budget.</p>
          </div>
          <div>
            <h2>Remember what fits</h2>
            <p>A 32 isn’t the same everywhere. Note your size in each brand and check it before you buy.</p>
            <a href="#closet">Add a size to my closet</a>
          </div>
        </section>
        <p className="notice">This is an early version. The clothes and prices are samples, and nothing is for sale yet.</p>
      </div>
    </>
  )
}
