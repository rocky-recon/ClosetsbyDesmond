import { useId, useState } from 'react'
import Outfit from '../components/Outfit.jsx'
import { FIT_ADVICE, FIT_FIELDS, FIT_ITEMS, FIT_RESULTS, MAX_FITS, addFit, cleanFit, outfitKey } from '../lib/storage.js'

const BLANK = { brand: '', size: '', item: 'tops', result: 'right' }

function Select({ label, options, value, onChange }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {Object.entries(options).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
    </div>
  )
}

function Fits({ fits, onFits }) {
  const id = useId()
  const [draft, setDraft] = useState(BLANK)
  const [problem, setProblem] = useState('')
  const [said, setSaid] = useState('')
  const change = (key) => (value) => setDraft({ ...draft, [key]: value })
  const add = (event) => {
    event.preventDefault()
    const fit = cleanFit(draft)
    setSaid('')
    if (!fit) return setProblem('Enter the brand and the size.')
    if (fits.length >= MAX_FITS) return setProblem(`You can keep ${MAX_FITS} sizes. Remove one first.`)
    onFits(addFit(fits, fit))
    setDraft({ ...BLANK, item: draft.item })
    setProblem('')
    setSaid(`Saved ${fit.brand} ${fit.size}`)
    event.currentTarget.querySelector('input').focus()
  }
  return (
    <section className="stack" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} tabIndex={-1}>What fits me</h2>
      {fits.length > 0 && (
        <ul className="fits">
          {fits.map((fit) => (
            <li key={`${fit.brand}|${fit.item}|${fit.size}`}>
              <span><strong>{fit.brand} {fit.size}</strong><span className="soft">{FIT_ITEMS[fit.item]}. {FIT_ADVICE[fit.result]}</span></span>
              <button
                type="button" className="quiet" aria-label={`Remove ${fit.brand} ${fit.size}, ${FIT_ITEMS[fit.item]}`}
                onClick={() => { onFits(fits.filter((f) => f !== fit)); document.getElementById(`${id}-title`).focus() }}
              >Remove</button>
            </li>
          ))}
        </ul>
      )}
      <form className="panel" onSubmit={add} noValidate>
        <div className="grid">
          {Object.entries(FIT_FIELDS).map(([key, field]) => (
            <div className="field" key={key}>
              <label htmlFor={`${id}-${key}`}>{field.label}</label>
              <input
                id={`${id}-${key}`} maxLength={field.max} autoComplete="off" value={draft[key]}
                onChange={(e) => change(key)(e.target.value)}
              />
            </div>
          ))}
          <Select label="What is it?" options={FIT_ITEMS} value={draft.item} onChange={change('item')} />
          <Select label="How did it fit?" options={FIT_RESULTS} value={draft.result} onChange={change('result')} />
        </div>
        <p className="problem" role="alert">{problem}</p>
        <button className="button">Save this size</button>
        <p role="status">{said}</p>
      </form>
    </section>
  )
}

export default function Closet({ closet, fits, onToggle, onFits }) {
  return (
    <div className="wrap wide stack">
      <h1 tabIndex={-1}>My closet</h1>
      <Fits fits={fits} onFits={onFits} />
      <h2 id="saved" tabIndex={-1}>Saved outfits</h2>
      {closet.length === 0 && <p>Nothing saved yet. <a href="#outfits">Look at outfits</a></p>}
      {closet.map((outfit, i) => (
        <Outfit
          key={outfitKey(outfit)} title={`Saved outfit ${i + 1}`} outfit={outfit} saved
          onSave={() => { onToggle(outfit); document.getElementById('saved').focus() }}
        />
      ))}
      <p className="soft">Your closet is kept in this browser only. Clearing your browser data deletes it.</p>
    </div>
  )
}
