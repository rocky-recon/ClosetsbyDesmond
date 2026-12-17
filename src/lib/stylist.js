import { CATALOG, SLOTS, findPiece } from './catalog.js'

// Builds complete outfits from four answers. Plain rules, no AI: the same answers always give the
// same outfits, so every choice can be explained and tested.

export const QUESTIONS = {
  occasion: { ask: 'What are you dressing for?', options: { e: 'Everyday', j: 'Work', d: 'Dinner out', o: 'Outdoors' } },
  weather: { ask: 'What’s the weather like?', options: { w: 'Warm', m: 'Mild', c: 'Cold' } },
  palette: {
    ask: 'Which colors do you reach for?',
    options: { earth: 'Olive, tan and brown', blue: 'Blues', neutral: 'Black, gray and white' },
  },
  budget: { ask: 'What would you spend on the whole outfit?', options: { 300: 'Up to $300', 450: 'Up to $450', any: 'No limit' } },
}
export const OUTFITS = 3

/** True only if every question has one of its own answers. */
export const answered = (answers) =>
  Object.entries(QUESTIONS).every(([key, q]) => Object.hasOwn(q.options, answers?.[key] ?? ''))

export const totalPrice = (pieces) => pieces.reduce((sum, piece) => sum + piece.price, 0)
const limit = (answers) => (answers.budget === 'any' ? Infinity : Number(answers.budget))
const suits = (piece, answers) => piece.weather.includes(answers.weather) && piece.occasions.includes(answers.occasion)
// Nobody needs a jacket when it's warm.
const slotsFor = (answers) => Object.keys(SLOTS).filter((slot) => slot !== 'layer' || answers.weather !== 'w')

/** Higher is better. Null means these pieces shouldn't be worn together. */
function score(pieces, answers) {
  const bySlot = Object.fromEntries(pieces.map((p) => [p.slot, p]))
  const { layer, top, bottom } = bySlot
  if (top.color === bottom.color || layer?.color === bottom.color) return null // reads as a uniform
  if (layer && (layer.color === top.color || layer.name === top.name)) return null
  const dressy = pieces.map((p) => p.dressy)
  const gap = Math.max(...dressy) - Math.min(...dressy)
  if (gap > 2) return null // a topcoat over trail pants
  const inPalette = pieces.filter((p) => p.palette === answers.palette).length
  const wanted = { e: 1.5, o: 1, j: 3, d: 3.2 }[answers.occasion]
  const average = dressy.reduce((a, b) => a + b, 0) / dressy.length
  // About half in the colors you like, the rest to set them off.
  return 3 * Math.min(inPalette, 2) + 0.5 * inPalette - gap - 2 * Math.abs(average - wanted)
}

/** Every outfit that fits the answers, best first. */
function allOutfits(answers) {
  let sets = [[]]
  for (const slot of slotsFor(answers)) {
    const options = CATALOG.filter((piece) => piece.slot === slot && suits(piece, answers))
    sets = sets.flatMap((set) => options.map((piece) => [...set, piece]))
  }
  return sets
    .filter((pieces) => totalPrice(pieces) <= limit(answers))
    .map((pieces) => ({ pieces, score: score(pieces, answers) }))
    .filter((outfit) => outfit.score !== null)
    .sort((a, b) => b.score - a.score)
}

/** Three outfits that differ from each other, as lists of piece ids. */
export function buildOutfits(answers) {
  if (!answered(answers)) return []
  // A swap may leave your colors behind, but a suggestion never does.
  const ranked = allOutfits(answers).filter(({ pieces }) => pieces.some((p) => p.palette === answers.palette))
  const chosen = []
  const uses = new Map()
  while (chosen.length < OUTFITS) {
    let best = null
    for (const outfit of ranked) {
      const tops = chosen.flat()
      if (outfit.pieces.some((p) => p.slot === 'top' && tops.includes(p.id))) continue
      const repeats = outfit.pieces.reduce((sum, p) => sum + (uses.get(p.id) ?? 0), 0)
      const value = outfit.score - 3 * repeats
      if (!best || value > best.value) best = { value, pieces: outfit.pieces }
    }
    if (!best) break
    chosen.push(best.pieces.map((p) => p.id))
    for (const p of best.pieces) uses.set(p.id, (uses.get(p.id) ?? 0) + 1)
  }
  return chosen
}

/** Pieces that could replace this one and still work with the rest, in a steady order so tapping Swap goes round them all. */
export function swapsFor(outfit, slot, answers) {
  const pieces = outfit.map(findPiece)
  return CATALOG.filter((piece) => {
    if (piece.slot !== slot || !suits(piece, answers)) return false
    const next = pieces.map((p) => (p.slot === slot ? piece : p))
    return totalPrice(next) <= limit(answers) && score(next, answers) !== null
  }).map((piece) => piece.id)
}
export function swap(outfit, slot, answers) {
  const now = outfit.find((id) => findPiece(id).slot === slot)
  const options = swapsFor(outfit, slot, answers)
  const next = options[(options.indexOf(now) + 1) % options.length] ?? now
  return outfit.map((id) => (id === now ? next : id))
}

/** A short, true reason, worked out from the pieces themselves. */
export function reason(outfit, answers) {
  const pieces = outfit.map(findPiece)
  const liked = pieces.filter((p) => p.palette === answers.palette)
  const others = pieces.filter((p) => p.palette !== answers.palette)
  const names = (list) => new Intl.ListFormat('en-US').format(list.map((p) => `${p.color} ${p.name.toLowerCase()}`))
  if (liked.length === 0) return 'A change from your usual colors, kept to your budget.'
  if (others.length === 0) return 'All in the colors you like, in different shades so it doesn’t look like a uniform.'
  return `Your colors: ${names(liked)}. The ${names(others)} ${others.length === 1 && !/s$/.test(others[0].name) ? 'sets' : 'set'} ${liked.length === 1 ? 'that' : 'them'} off.`
}
