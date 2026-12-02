/**
 * Instellingen rond reviews, op één plek.
 *
 * De termijn stond eerder alleen in de cron-route. Hij komt ook terug in
 * wat we klanten vertellen, dus hij hoort hier te staan en nergens
 * anders hardgecodeerd te worden.
 */

/** Aantal dagen na verzending voordat we om een review vragen. */
export const REVIEW_REQUEST_DAYS_AFTER_SHIPPING = 5

/** Hoeveel reviewmails de cron per keer verstuurt, oudste eerst. */
export const REVIEW_EMAILS_PER_CRON_RUN = 15

/** Resend staat een paar mails per seconde toe; dit houdt daar ruim marge op. */
export const REVIEW_EMAIL_PAUSE_MS = 400

export const REVIEW_STATUSES = ['pending', 'published', 'rejected'] as const
export type ReviewStatus = (typeof REVIEW_STATUSES)[number]

/** Wat we aan foto's accepteren. Serverside gecontroleerd, niet alleen in de browser. */
export const PHOTO_MAX_BYTES = 5 * 1024 * 1024
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/heic', 'image/heif', 'image/webp'] as const

export function isAllowedPhotoType(type: string): boolean {
  return (PHOTO_TYPES as readonly string[]).includes(type.toLowerCase())
}

export const MAX_NAME_LENGTH = 80
export const MAX_TEXT_LENGTH = 2000

/**
 * Hoeveel reviews over ándere producten een productpagina maximaal
 * toont.
 *
 * Twee en niet alles: de sectie heet "Wat anderen ervan vinden" en gaat
 * in de eerste plaats over het product dat je bekijkt. Een lange rij
 * reviews over andere artikelen duwt dat weg.
 */
export const REVIEW_SPOTLIGHT_MAX = 2

/**
 * Wat er in het productinfoblok bij de prijs komt te staan.
 *
 * Twee gevallen, en het verschil is geen opmaak maar een bewering:
 * `dit-product` is het gemiddelde van dit artikel, `ander-product` is
 * een review die ergens anders over gaat. Die tweede mag nooit als het
 * cijfer van dit product gelezen kunnen worden, dus de productnaam
 * hoort er in de tekst bij - en hij gaat niet mee in de structured
 * data, want dan zou Google hem alsnog aan dit product hangen.
 */
export type ReviewSamenvatting =
  | { bron: 'dit-product'; gemiddelde: number; aantal: number }
  | { bron: 'ander-product'; rating: number; productNaam: string; productSlug: string }

/**
 * Kiest wat er bij de prijs komt te staan: het eigen gemiddelde, en
 * anders de nieuwste review over een ander product.
 *
 * Het eigen cijfer gaat altijd voor. Zodra een product zijn eerste
 * review heeft, verdwijnt de verwijzing naar het andere product daar
 * dus vanzelf - zonder dat hier iets omgezet hoeft te worden.
 *
 * Nieuwste eerst en niet hoogste eerst. We vertellen bezoekers onderaan
 * de pagina dat we elke echte review plaatsen, ook een kritische; dan
 * kun je hier niet stilletjes de vriendelijkste uitkiezen.
 */
export function reviewSamenvatting(
  eigen: { aantal: number; gemiddelde: number },
  elders: readonly { rating: number; productName: string; productSlug: string }[]
): ReviewSamenvatting | null {
  if (eigen.aantal > 0) {
    return { bron: 'dit-product', gemiddelde: eigen.gemiddelde, aantal: eigen.aantal }
  }
  const nieuwste = elders[0]
  if (!nieuwste) return null
  return {
    bron: 'ander-product',
    rating: nieuwste.rating,
    productNaam: nieuwste.productName,
    productSlug: nieuwste.productSlug,
  }
}
