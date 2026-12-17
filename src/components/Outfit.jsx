import { SLOTS, findPiece } from '../lib/catalog.js'
import { totalPrice } from '../lib/stylist.js'
import Garment from './Garment.jsx'

/** One outfit on a rail. `onSwap` is left out for saved outfits, which stay as they were saved. */
export default function Outfit({ title, outfit, why, saved, onSave, onSwap, canSwap }) {
  const pieces = outfit.map(findPiece)
  return (
    <section className="outfit" aria-label={title}>
      <div className="rail">{pieces.map((piece) => <Garment key={piece.slot} piece={piece} />)}</div>
      <div className="outfit-text">
        <div className="outfit-head">
          <h2>{title}</h2>
          <p className="price">${totalPrice(pieces)}</p>
        </div>
        {why && <p>{why}</p>}
        <ul className="pieces">
          {pieces.map((piece) => (
            <li key={piece.slot}>
              <span><strong>{piece.name}</strong><span className="soft">{piece.color}, ${piece.price}</span></span>
              {onSwap && canSwap(piece.slot) && (
                <button type="button" className="quiet" onClick={() => onSwap(piece.slot)} aria-label={`Swap the ${SLOTS[piece.slot].toLowerCase()} in ${title}`}>Swap</button>
              )}
            </li>
          ))}
        </ul>
        <button type="button" className={`button ${saved ? 'secondary' : ''}`} onClick={onSave}>
          {onSwap ? (saved ? 'Saved. Take it out of my closet' : 'Save to my closet') : 'Take it out of my closet'}
        </button>
      </div>
    </section>
  )
}
