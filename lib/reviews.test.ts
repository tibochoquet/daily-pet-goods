import test from 'node:test'
import assert from 'node:assert/strict'
import { reviewSamenvatting } from './reviews'

/**
 * Tests voor de regel die bij de prijs komt te staan.
 *
 * Wat hier echt fout kan gaan, is dat een product sterren krijgt die
 * niet van hem zijn. Eén review over de hondenjas staat op elke
 * productpagina, dus de vraag "van wie is dit cijfer" wordt op elke
 * pagina opnieuw gesteld en moet overal hetzelfde antwoord geven.
 */

const hondenjas = {
  rating: 5,
  productName: 'Hondenjas Grijs met Rits',
  productSlug: 'hondenjas-grijs-rits',
}

test('zonder enige review komt er geen regel bij de prijs', () => {
  assert.equal(reviewSamenvatting({ aantal: 0, gemiddelde: 0 }, []), null)
})

test('een eigen review levert het eigen cijfer op', () => {
  const regel = reviewSamenvatting({ aantal: 3, gemiddelde: 4.7 }, [hondenjas])
  assert.deepEqual(regel, { bron: 'dit-product', gemiddelde: 4.7, aantal: 3 })
})

test('het eigen cijfer gaat voor op een review over een ander product', () => {
  // Ook als dat andere product vijf sterren heeft en dit product vier:
  // het cijfer bij de prijs hoort bij het product dat je bekijkt.
  const regel = reviewSamenvatting({ aantal: 1, gemiddelde: 4 }, [hondenjas])
  assert.equal(regel?.bron, 'dit-product')
})

test('zonder eigen review komt de review over het andere product erin, met naam en link', () => {
  const regel = reviewSamenvatting({ aantal: 0, gemiddelde: 0 }, [hondenjas])
  assert.deepEqual(regel, {
    bron: 'ander-product',
    rating: 5,
    productNaam: 'Hondenjas Grijs met Rits',
    productSlug: 'hondenjas-grijs-rits',
  })
})

test('van meerdere reviews elders wint de eerste, niet de hoogst beoordeelde', () => {
  // De query levert nieuwste eerst. Zou hier op cijfer gesorteerd
  // worden, dan werd dit een etalage van alleen de vriendelijkste
  // reviews - precies wat we onderaan de pagina beloven niet te doen.
  const regel = reviewSamenvatting({ aantal: 0, gemiddelde: 0 }, [
    { rating: 3, productName: 'Koelmat voor Katten', productSlug: 'koelmat-kat' },
    hondenjas,
  ])
  assert.equal(regel?.bron, 'ander-product')
  assert.equal(regel?.bron === 'ander-product' && regel.rating, 3)
  assert.equal(regel?.bron === 'ander-product' && regel.productSlug, 'koelmat-kat')
})

test('een product met reviews laat de verwijzing naar het andere product vallen', () => {
  // Zodra dit product zijn eerste review heeft, verdwijnt de regel over
  // het andere artikel vanzelf. Dat hoort geen handwerk te zijn.
  const voor = reviewSamenvatting({ aantal: 0, gemiddelde: 0 }, [hondenjas])
  const na = reviewSamenvatting({ aantal: 1, gemiddelde: 5 }, [hondenjas])
  assert.equal(voor?.bron, 'ander-product')
  assert.equal(na?.bron, 'dit-product')
})
