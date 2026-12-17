import { test } from 'node:test'
import assert from 'assert/strict'
import { BUNDEL_PRIJS, bundelAanbieding, bundelKorting, bundelLabel } from './bordenBundel'

const BORD = 34.99
/** Wat twee losse borden kosten, min de bundelprijs. */
const PER_BUNDEL = Math.round((2 * BORD - BUNDEL_PRIJS) * 100) / 100

test('zonder borden geen korting', () => {
  const k = bundelKorting([])
  assert.equal(k.bundels, 0)
  assert.equal(k.amountOff, 0)
  assert.equal(k.nogNodig, 0)
})

test('één bord krijgt geen korting, maar vraagt er wel één bij', () => {
  const k = bundelKorting([{ price: BORD, quantity: 1 }])
  assert.equal(k.bundels, 0)
  assert.equal(k.amountOff, 0)
  assert.equal(k.aantal, 1)
  assert.equal(k.nogNodig, 1)
})

test('twee borden samen kosten de bundelprijs', () => {
  const k = bundelKorting([{ price: BORD, quantity: 1 }, { price: BORD, quantity: 1 }])
  assert.equal(k.bundels, 1)
  assert.equal(k.amountOff, PER_BUNDEL)
  assert.equal(k.nogNodig, 0)
  // Wat de klant uiteindelijk betaalt, is precies de bundelprijs.
  assert.equal(Math.round((2 * BORD - k.amountOff) * 100) / 100, BUNDEL_PRIJS)
})

test('twee keer hetzelfde ontwerp telt ook als bundel', () => {
  // Kan in de praktijk niet - van elk bord is er één - maar de
  // rekenregel mag daar niet van afhangen.
  const k = bundelKorting([{ price: BORD, quantity: 2 }])
  assert.equal(k.bundels, 1)
  assert.equal(k.amountOff, PER_BUNDEL)
})

test('drie borden: één bundel en één los', () => {
  const k = bundelKorting([{ price: BORD, quantity: 3 }])
  assert.equal(k.bundels, 1)
  assert.equal(k.aantal, 3)
  assert.equal(k.nogNodig, 1)
  assert.equal(Math.round((3 * BORD - k.amountOff) * 100) / 100, Math.round((BUNDEL_PRIJS + BORD) * 100) / 100)
})

test('vier borden geven twee bundels', () => {
  const k = bundelKorting([{ price: BORD, quantity: 2 }, { price: BORD, quantity: 2 }])
  assert.equal(k.bundels, 2)
  assert.equal(k.amountOff, Math.round(2 * PER_BUNDEL * 100) / 100)
  assert.equal(k.nogNodig, 0)
})

test('de duurste borden gaan samen in de eerste bundel', () => {
  // Zouden de twee goedkoopste gepaard worden, dan kreeg de klant minder
  // korting over precies dezelfde winkelwagen.
  const k = bundelKorting([
    { price: 50, quantity: 1 },
    { price: 40, quantity: 1 },
    { price: 30, quantity: 1 },
  ])
  assert.equal(k.bundels, 1)
  assert.equal(k.amountOff, Math.round((90 - BUNDEL_PRIJS) * 100) / 100)
})

test('een bundel die duurder zou uitvallen geeft nul korting, geen negatieve', () => {
  const k = bundelKorting([{ price: 10, quantity: 2 }])
  assert.equal(k.bundels, 1)
  assert.equal(k.amountOff, 0)
})

test('onzinnige regels tellen niet mee', () => {
  const k = bundelKorting([
    { price: BORD, quantity: 2 },
    { price: 0, quantity: 4 },
    { price: -5, quantity: 2 },
    { price: BORD, quantity: 1.5 },
    { price: BORD, quantity: -1 },
    { price: Number.NaN, quantity: 2 },
  ])
  assert.equal(k.aantal, 2)
  assert.equal(k.bundels, 1)
  assert.equal(k.amountOff, PER_BUNDEL)
})

test('centen blijven heel bij een oneven aantal', () => {
  // 34,99 is in centen 3499; twee daarvan is 6998, min 4999 is 1999.
  const k = bundelKorting([{ price: 34.99, quantity: 2 }])
  assert.equal(k.amountOff, 19.99)
})

test('de teksten noemen het echte bedrag', () => {
  assert.equal(bundelAanbieding(), '2 borden voor € 49,99')
  assert.equal(bundelLabel(1), 'Bundelkorting (2 borden voor € 49,99)')
  assert.equal(bundelLabel(2), 'Bundelkorting (4 borden voor € 99,98)')
})
