import { SLOTS, findPiece } from './catalog.js'
import { OUTFITS, QUESTIONS, answered } from './stylist.js'

// Everything lives in this browser (localStorage) and is never sent anywhere. Whatever comes back
// is treated as untrusted: size-capped, then copied field by field.
const KEY = 'closets-by-desmond:v1'
const MAX_SAVED = 100_000
export const MAX_CLOSET = 50
export const MAX_FITS = 100

export const FIT_ITEMS = { tops: 'Tops', layers: 'Jackets', bottoms: 'Bottoms', shoes: 'Shoes' }
export const FIT_RESULTS = { right: 'Just right', small: 'Too small', big: 'Too big' }
export const FIT_ADVICE = { right: 'Your size', small: 'Too small: go up a size', big: 'Too big: go down a size' }
export const FIT_FIELDS = { brand: { label: 'Brand', max: 40 }, size: { label: 'Size on the label', max: 12 } }

const object = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {})
const list = (value) => (Array.isArray(value) ? value : [])

/** A real outfit: known pieces, at most one per slot, with a top, bottom and shoes. */
function isOutfit(ids) {
  if (!Array.isArray(ids) || ids.length > 4 || !ids.every((id) => typeof id === 'string' && findPiece(id))) return false
  const slots = ids.map((id) => findPiece(id).slot)
  return new Set(slots).size === slots.length && Object.keys(SLOTS).every((slot) => slot === 'layer' || slots.includes(slot))
}
export const outfitKey = (ids) => ids.join('+')

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
/** Returns a clean fit note, or null if the brand or size is missing. */
export function cleanFit(raw) {
  const { brand, size, item, result } = object(raw)
  const fit = {
    brand: text(brand, FIT_FIELDS.brand.max), size: text(size, FIT_FIELDS.size.max),
    item: Object.hasOwn(FIT_ITEMS, item) ? item : 'tops', result: Object.hasOwn(FIT_RESULTS, result) ? result : 'right',
  }
  return fit.brand && fit.size ? fit : null
}
const sameFit = (a, b) =>
  a.brand.toLowerCase() === b.brand.toLowerCase() && a.item === b.item && a.size.toLowerCase() === b.size.toLowerCase()
/** Adds a note, replacing an earlier one for the same brand, item and size. Sorted by brand. */
export const addFit = (fits, fit) =>
  [...fits.filter((f) => !sameFit(f, fit)), fit].sort((a, b) => a.brand.localeCompare(b.brand) || a.item.localeCompare(b.item))

export function cleanSaved(raw) {
  const { answers, outfits, closet, fits } = object(raw)
  const known = Object.fromEntries(Object.entries(QUESTIONS).map(([key, q]) => {
    const value = object(answers)[key]
    return [key, typeof value === 'string' && Object.hasOwn(q.options, value) ? value : '']
  }))
  const seen = new Set()
  return {
    answers: known,
    outfits: answered(known) ? list(outfits).filter(isOutfit).slice(0, OUTFITS) : [],
    closet: list(closet).filter((ids) => isOutfit(ids) && !seen.has(outfitKey(ids)) && seen.add(outfitKey(ids))).slice(0, MAX_CLOSET),
    fits: list(fits).map(cleanFit).filter(Boolean).slice(0, MAX_FITS).reduce(addFit, []),
  }
}

// localStorage is looked up inside the try because just touching it can throw when storage is blocked.
export function load(storage) {
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(KEY)
    return cleanSaved(raw && raw.length <= MAX_SAVED ? JSON.parse(raw) : null)
  } catch {
    return cleanSaved(null)
  }
}
/** False if the browser wouldn't save it. */
export function save(value, storage) {
  try {
    (storage ?? globalThis.localStorage).setItem(KEY, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
