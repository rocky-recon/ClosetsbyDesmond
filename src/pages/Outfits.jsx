import { useState } from 'react'
import Outfit from '../components/Outfit.jsx'
import { findPiece } from '../lib/catalog.js'
import { outfitKey } from '../lib/storage.js'
import { QUESTIONS, reason, swap, swapsFor } from '../lib/stylist.js'

export default function Outfits({ answers, outfits, closet, onChange, onToggle }) {
  const [said, setSaid] = useState('')
  if (outfits.length === 0) {
    return (
      <div className="wrap stack">
        <h1 tabIndex={-1}>No outfits yet</h1>
        <p className="lead">Answer four quick questions and they’ll show up here.</p>
        <a className="button" href="#quiz">Get my outfits</a>
      </div>
    )
  }
  const inCloset = (outfit) => closet.some((saved) => outfitKey(saved) === outfitKey(outfit))
  const doSwap = (index, slot) => {
    const next = swap(outfits[index], slot, answers)
    onChange(outfits.map((outfit, i) => (i === index ? next : outfit)))
    const piece = next.map(findPiece).find((p) => p.slot === slot)
    setSaid(`Now: ${piece.name}, ${piece.color}, $${piece.price}`)
  }
  return (
    <div className="wrap wide stack">
      <h1 tabIndex={-1}>Your three outfits</h1>
      <p className="lead">
        {Object.entries(QUESTIONS).map(([key, q]) => q.options[answers[key]]).join(' · ')} <a href="#quiz">Change</a>
      </p>
      <p className="sr" role="status">{said}</p>
      {outfits.map((outfit, i) => (
        <Outfit
          key={i} title={`Outfit ${i + 1}`} outfit={outfit} why={reason(outfit, answers)}
          saved={inCloset(outfit)} onSave={() => onToggle(outfit)}
          onSwap={(slot) => doSwap(i, slot)} canSwap={(slot) => swapsFor(outfit, slot, answers).length > 1}
        />
      ))}
      <p className="notice">Sample clothes and prices. Nothing here is for sale yet.</p>
    </div>
  )
}
