import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CATALOG, SLOTS, findPiece } from '../src/lib/catalog.js'
import { OUTFITS, QUESTIONS, answered, buildOutfits, reason, swap, swapsFor, totalPrice } from '../src/lib/stylist.js'
import { addFit, cleanFit, cleanSaved, load, save } from '../src/lib/storage.js'

const everyAnswer = Object.entries(QUESTIONS).reduce(
  (sets, [key, q]) => sets.flatMap((set) => Object.keys(q.options).map((value) => ({ ...set, [key]: value }))), [{}])
const check = (outfit, answers) => {
  const pieces = outfit.map(findPiece)
  const slots = pieces.map((p) => p.slot)
  assert.deepEqual(slots, Object.keys(SLOTS).filter((s) => s !== 'layer' || answers.weather !== 'w'))
  for (const p of pieces) assert.ok(p.weather.includes(answers.weather) && p.occasions.includes(answers.occasion), p.id)
  if (answers.budget !== 'any') assert.ok(totalPrice(pieces) <= Number(answers.budget))
}

test('every possible set of answers gets three complete, different outfits in budget', () => {
  assert.equal(everyAnswer.length, 108)
  for (const answers of everyAnswer) {
    const outfits = buildOutfits(answers)
    assert.equal(outfits.length, OUTFITS, JSON.stringify(answers))
    for (const outfit of outfits) {
      check(outfit, answers)
      assert.ok(outfit.some((id) => findPiece(id).palette === answers.palette), `${JSON.stringify(answers)} ${outfit}`)
    }
    const tops = outfits.map((o) => o.find((id) => findPiece(id).slot === 'top'))
    assert.equal(new Set(tops).size, OUTFITS)
  }
})

test('swapping only changes that piece, always stays valid, and comes back round', () => {
  for (const answers of everyAnswer) {
    for (const outfit of buildOutfits(answers)) {
      for (const slot of outfit.map((id) => findPiece(id).slot)) {
        const choices = swapsFor(outfit, slot, answers)
        assert.ok(choices.some((id) => outfit.includes(id)))
        let now = outfit
        for (let i = 0; i < choices.length; i++) {
          now = swap(now, slot, answers)
          check(now, answers)
          assert.ok(now.filter((id) => !outfit.includes(id)).length <= 1)
        }
        assert.deepEqual(now, outfit)
      }
    }
  }
})

test('unfinished or unknown answers give nothing', () => {
  assert.equal(answered({}), false)
  assert.equal(answered(null), false)
  assert.equal(answered({ ...everyAnswer[0], weather: 'constructor' }), false)
  assert.deepEqual(buildOutfits({ ...everyAnswer[0], budget: '' }), [])
})

test('reasons name real pieces', () => {
  for (const answers of everyAnswer) for (const outfit of buildOutfits(answers)) assert.match(reason(outfit, answers), /^[A-Z].+\.$/)
})

test('catalog entries are unique and well formed', () => {
  assert.equal(new Set(CATALOG.map((p) => p.id)).size, CATALOG.length)
  for (const p of CATALOG) {
    assert.ok(Object.hasOwn(SLOTS, p.slot) && Object.hasOwn(QUESTIONS.palette.options, p.palette), p.id)
    assert.match(p.hex, /^#[0-9a-f]{6}$/)
    assert.ok(Number.isInteger(p.price) && p.price > 0)
  }
})

test('junk in storage becomes a fresh start', () => {
  const blank = cleanSaved(null)
  for (const junk of ['x', 7, [], { answers: [], outfits: 'x', closet: [['nope']], fits: [null, 4] }]) assert.deepEqual(cleanSaved(junk), blank)
  assert.deepEqual(load({ getItem: () => '{broken' }), blank)
  assert.deepEqual(load({ getItem() { throw new Error('blocked') } }), blank)
  assert.equal(save(blank, { setItem() { throw new Error('full') } }), false)
})

test('saved things come back the same; duplicates and impossible outfits are dropped', () => {
  const answers = everyAnswer[0]
  const outfits = buildOutfits(answers)
  const tops = CATALOG.filter((p) => p.slot === 'top').map((p) => p.id)
  const saved = { answers, outfits, closet: [outfits[0]], fits: [{ brand: 'Acme', size: '32x30', item: 'bottoms', result: 'small' }] }
  const store = new Map()
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }
  assert.equal(save(saved, storage), true)
  assert.deepEqual(load(storage), saved)
  assert.equal(cleanSaved({ closet: [outfits[0], outfits[0], tops.slice(0, 3), outfits[0].slice(1)] }).closet.length, 1)
})

test('fit notes need a brand and size, and a new note replaces the old one', () => {
  assert.equal(cleanFit({ brand: ' ', size: 'M' }), null)
  assert.equal(cleanFit({ brand: 'A', size: '' }), null)
  assert.deepEqual(cleanFit({ brand: ' Acme ', size: 'M', item: 'constructor', result: 'x' }), { brand: 'Acme', size: 'M', item: 'tops', result: 'right' })
  const one = cleanFit({ brand: 'Acme', size: 'M', result: 'small' })
  const fits = addFit([one], cleanFit({ brand: 'ACME', size: 'm', result: 'right' }))
  assert.equal(fits.length, 1)
  assert.equal(fits[0].result, 'right')
  assert.equal(addFit(fits, cleanFit({ brand: 'Acme', size: 'L' })).length, 2)
})
