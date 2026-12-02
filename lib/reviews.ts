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
 * Hoeveel gepubliceerde reviews we in één keer uit de database halen
 * voor de kaarten, de homepage en de verwijzingen tussen producten.
 *
 * Eén query per render, gedeeld door alle productkaarten op een pagina;
 * zonder die grens zou een kaart de hele tabel lezen. Nieuwste eerst,
 * dus wat erbuiten valt is het oudste.
 *
 * Het gemiddelde bij een product op de productpagina komt hier NIET
 * uit: dat heeft zijn eigen query zonder grens, want dat cijfer staat
 * ook in de structured data en moet exact zijn. Op een kaart kan het
 * cijfer dus pas gaan afwijken zodra er meer dan dit aantal reviews
 * gepubliceerd is - dan verdient een kaart een eigen query of een
 * voorberekende kolom.
 */
export const REVIEW_SCAN_MAX = 200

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

/**
 * De reviews die over ándere producten gaan dan dit, nieuwste eerst.
 *
 * Pure selectie over de lijst die al opgehaald is, zodat elke
 * productkaart op een pagina dezelfde query deelt. De lijst komt al
 * gesorteerd uit de database; hier wordt niet opnieuw gesorteerd, want
 * sorteren op cijfer zou hier een etalage van alleen de vriendelijkste
 * reviews van maken.
 */
export function reviewsElders<T extends { productSlug: string }>(
  alle: readonly T[],
  productSlug: string,
  max: number = REVIEW_SPOTLIGHT_MAX
): T[] {
  return alle.filter((r) => r.productSlug !== productSlug).slice(0, max)
}

/**
 * Aantal en gemiddelde van één product, gerekend over een lijst die al
 * opgehaald is.
 *
 * Voor de productkaarten. Op de productpagina zelf wordt dit met een
 * eigen query gedaan - zie REVIEW_SCAN_MAX voor waarom dat verschil er
 * is. Dezelfde afronding als daar: op één decimaal, elke review even
 * zwaar.
 */
export function reviewCijfer<T extends { productSlug: string; rating: number }>(
  alle: readonly T[],
  productSlug: string
): { aantal: number; gemiddelde: number } {
  const eigen = alle.filter((r) => r.productSlug === productSlug)
  if (eigen.length === 0) return { aantal: 0, gemiddelde: 0 }
  const som = eigen.reduce((t, r) => t + r.rating, 0)
  return { aantal: eigen.length, gemiddelde: Math.round((som / eigen.length) * 10) / 10 }
}

/**
 * Eén review, klaar om te tonen.
 *
 * De datum gaat als tekst mee in plaats van als Date, net als de
 * pre-orderdatum: anders bepaalt de klok van de bezoeker welke maand
 * er staat en wijkt wat React rendert af van de HTML die hij kreeg.
 *
 * `overProduct` is null als de review over het product gaat dat je
 * bekijkt. Staat er wel iets in, dan MOET dat in beeld komen - anders
 * leest een review over een jas als een oordeel over een voerbak.
 */
export interface UitgelichteReview {
  rating: number
  tekst: string
  naam: string
  datum: string
  geverifieerd: boolean
  overProduct: { naam: string; slug: string } | null
}

/**
 * Maakt van een databaserij de review zoals hij op de pagina komt.
 *
 * `huidigeSlug` bepaalt of de productnaam erbij hoort: bij het product
 * zelf is die naam ruis, bij een ander product is het precies wat de
 * bezoeker moet weten.
 */
export function uitgelichteReview<
  T extends {
    rating: number
    text: string
    name: string
    createdAt: Date
    verified: boolean
    productName: string
    productSlug: string
  },
>(r: T, huidigeSlug: string | null): UitgelichteReview {
  return {
    rating: r.rating,
    tekst: r.text,
    naam: r.name,
    datum: new Intl.DateTimeFormat('nl-NL', {
      timeZone: 'Europe/Amsterdam',
      month: 'long',
      year: 'numeric',
    }).format(r.createdAt),
    geverifieerd: r.verified,
    overProduct:
      r.productSlug === huidigeSlug ? null : { naam: r.productName, slug: r.productSlug },
  }
}
