import test from 'node:test'
import assert from 'node:assert/strict'
import { reviewCijfer, reviewSamenvatting, reviewsElders, uitgelichteReview } from './reviews'
import { productFamilie } from './products'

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

const koelmat = { productSlug: 'koelmat-hond', rating: 4 }
const jas = { productSlug: 'hondenjas-grijs-rits', rating: 5 }

test('reviewsElders laat het product zelf weg en houdt de volgorde aan', () => {
  const alle = [jas, koelmat]
  assert.deepEqual(reviewsElders(alle, 'hondenjas-grijs-rits'), [koelmat])
  assert.deepEqual(reviewsElders(alle, 'koelmat-hond'), [jas])
  // Een product zonder enige review elders houdt een lege lijst over.
  assert.deepEqual(reviewsElders([jas], 'hondenjas-grijs-rits'), [])
})

test('reviewsElders houdt zich aan het maximum', () => {
  const alle = [jas, koelmat, { productSlug: 'kattentunnel', rating: 5 }]
  assert.equal(reviewsElders(alle, 'voerbak-mangohout', 2).length, 2)
  assert.equal(reviewsElders(alle, 'voerbak-mangohout', 1).length, 1)
})

test('reviewCijfer rekent alleen over het eigen product', () => {
  const alle = [jas, koelmat, { productSlug: 'hondenjas-grijs-rits', rating: 4 }]
  // Vijf en vier over dezelfde jas is 4,5; de koelmat doet niet mee.
  assert.deepEqual(reviewCijfer(alle, 'hondenjas-grijs-rits'), { aantal: 2, gemiddelde: 4.5 })
  assert.deepEqual(reviewCijfer(alle, 'koelmat-hond'), { aantal: 1, gemiddelde: 4 })
  assert.deepEqual(reviewCijfer(alle, 'kattentunnel'), { aantal: 0, gemiddelde: 0 })
})

test('reviewCijfer rondt af op één decimaal, zoals de productpagina', () => {
  // 5, 4 en 4 is 4,333... en dat moet 4,3 worden en geen 4,33.
  const alle = [
    { productSlug: 'x', rating: 5 },
    { productSlug: 'x', rating: 4 },
    { productSlug: 'x', rating: 4 },
  ]
  assert.equal(reviewCijfer(alle, 'x').gemiddelde, 4.3)
})

const rij = {
  rating: 5,
  text: 'Wat een fijne jas.',
  name: 'Yvonne',
  createdAt: new Date('2026-12-02T09:00:00+01:00'),
  verified: true,
  productName: 'Hondenjas Grijs met Rits',
  productSlug: 'hondenjas-grijs-rits',
}

test('bij het product zelf blijft de productnaam weg', () => {
  const r = uitgelichteReview(rij, 'hondenjas-grijs-rits')
  assert.equal(r.overProduct, null)
  assert.equal(r.naam, 'Yvonne')
  assert.equal(r.geverifieerd, true)
})

test('bij een ander product gaat de productnaam altijd mee', () => {
  // Dit is de regel waar het om gaat: zonder deze naam leest een review
  // over een jas als een oordeel over een voerbak.
  const r = uitgelichteReview(rij, 'voerbak-mangohout')
  assert.deepEqual(r.overProduct, { naam: 'Hondenjas Grijs met Rits', slug: 'hondenjas-grijs-rits' })
  // En op de homepage, waar geen enkel product "dit product" is.
  assert.deepEqual(uitgelichteReview(rij, null).overProduct, {
    naam: 'Hondenjas Grijs met Rits',
    slug: 'hondenjas-grijs-rits',
  })
})

test('de datum staat in Nederlandse tijd, ongeacht de klok van de lezer', () => {
  // Twee december 's ochtends Nederlandse tijd is december, niet
  // november - ook voor een bezoeker die een paar tijdzones verderop zit.
  assert.equal(uitgelichteReview(rij, null).datum, 'december 2026')
  // Een minuut na middernacht in Amsterdam valt in UTC nog op 30
  // november; met een vaste tijdzone staat er toch december.
  const grens = { ...rij, createdAt: new Date('2026-12-01T00:01:00+01:00') }
  assert.equal(uitgelichteReview(grens, null).datum, 'december 2026')
})

test('een familie slaat het dier ervoor weg, zodat hond en kat elkaar aanvullen', () => {
  // Hierdoor staat een review over een hondenjas ook op een kattenjas,
  // maar niet op een voerbak.
  assert.equal(productFamilie('dog-clothing'), productFamilie('cat-clothing'))
  assert.equal(productFamilie('dog-travel'), productFamilie('pet-travel'))
  assert.equal(productFamilie('dog-care'), productFamilie('cat-care'))
  assert.notEqual(productFamilie('dog-clothing'), productFamilie('dog-feeding'))
  assert.equal(productFamilie('dog-walking'), 'walking')
})
