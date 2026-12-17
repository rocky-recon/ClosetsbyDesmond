import { useState } from 'react'
import { QUESTIONS } from '../lib/stylist.js'

export default function Quiz({ answers: saved, onDone }) {
  const [answers, setAnswers] = useState(saved)
  const [missing, setMissing] = useState([])
  const submit = (event) => {
    event.preventDefault()
    const left = Object.keys(QUESTIONS).filter((key) => !answers[key])
    setMissing(left)
    if (left.length) event.currentTarget.querySelector(`input[name="${left[0]}"]`).focus()
    else onDone(answers)
  }
  return (
    <form className="wrap stack" onSubmit={submit} noValidate>
      <h1 tabIndex={-1}>Four quick questions</h1>
      {Object.entries(QUESTIONS).map(([key, { ask, options }]) => (
        <fieldset key={key} aria-describedby={missing.includes(key) ? `${key}-problem` : undefined}>
          <legend>{ask}</legend>
          {missing.includes(key) && <p className="problem" id={`${key}-problem`}>Pick one</p>}
          <div className="picks">
            {Object.entries(options).map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio" name={key} value={value} checked={answers[key] === value}
                  onChange={() => { setAnswers({ ...answers, [key]: value }); setMissing(missing.filter((m) => m !== key)) }}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <p className="problem" role="alert">{missing.length > 0 && `${missing.length === 1 ? 'One question is' : `${missing.length} questions are`} left.`}</p>
      <button className="button">Show my outfits</button>
    </form>
  )
}
