import { getVariantById, productFamilie, products } from './products'
import type { CartLine } from './discounts'
import {
  BUNDEL_DISCOUNT_CODE,
  BUNDEL_FAMILIE,
  bundelKorting,
  bundelLabel,
  type BundelRegel,
} from './bordenBundel'

export interface BundelDiscount {
  /** Naast de kortingsregel in het overzicht, bij Stripe en in de mail. */
  label: string
  /** Gaat als `discountCode` mee in de Stripe-metadata, zodat je kunt filteren. */
  code: string
  /** Aantal complete bundels in deze winkelwagen. */
  bundels: number
  /** De korting zelf, in euro's, al afgerond op hele centen. */
  amountOff: number
}

/**
 * De bundelkorting over een winkelwagen, aan de serverkant.
 *
 * Staat los van lib/bordenBundel.ts omdat hiervoor de productdata nodig
 * is: welke regels zijn eigenlijk borden. Dat hoort bij de server
 * (checkout), niet bij de browserbundel.
 *
 * Net als `calculateSaleDiscount` in lib/saleCart.ts neemt dit alleen
 * variant-id's en aantallen aan en zoekt de prijs er zelf bij. Een
 * bedrag of een prijs uit de browser wordt nooit vertrouwd.
 *
 * Het rekenwerk zelf staat hier níet: dat is `bundelKorting`, dezelfde
 * functie die de winkelwagenpagina gebruikt. Zou de server zijn eigen
 * variant van de formule hebben, dan is een afwijking van een cent
 * tussen scherm en Stripe een kwestie van tijd.
 */
export function calculateBundelDiscount(items: CartLine[]): BundelDiscount | null {
  const regels: BundelRegel[] = []

  for (const item of items) {
    const found = getVariantById(item.id)
    if (!found) continue
    if (productFamilie(found.product.category) !== BUNDEL_FAMILIE) continue
    // Zonder prijs valt er niets te bundelen; zo'n variant hoort sowieso
    // niet in een winkelwagen te zitten.
    if (found.variant.price === null) continue
    regels.push({ price: found.variant.price, quantity: item.quantity })
  }

  const korting = bundelKorting(regels)
  if (korting.bundels === 0 || korting.amountOff <= 0) return null

  return {
    label: bundelLabel(korting.bundels),
    code: BUNDEL_DISCOUNT_CODE,
    bundels: korting.bundels,
    amountOff: korting.amountOff,
  }
}

/**
 * De variant-id's waarop de bundel geldt.
 *
 * De winkelwagen staat in de browser van de bezoeker en bewaart alleen
 * id, naam, prijs en foto - of iets een bord is, weet hij niet. Dat komt
 * dus van hier, net als de pre-orderdatums.
 */
export function bundelVariantIds(): string[] {
  const ids: string[] = []
  for (const product of products) {
    if (productFamilie(product.category) !== BUNDEL_FAMILIE) continue
    for (const variant of product.variants) ids.push(variant.id)
  }
  return ids
}
