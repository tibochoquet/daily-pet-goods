/**
 * De bundelkorting op de metalen wandborden: twee voor een vaste prijs.
 *
 * Dit zat eerst als tweede variant ("2 stuks") op elk bord, en dat was
 * verkeerd: van elk ontwerp is er maar één exemplaar, dus twee keer
 * hetzelfde bord is helemaal niet te leveren. En het is ook niet wat de
 * aanbieding is - twee willekeurige borden samen, een hond en een kat
 * door elkaar mag.
 *
 * Daarom rekent de winkelwagen het nu uit over alle borden die erin
 * liggen. Geen code die de klant moet intypen en geen knop: twee borden
 * in de wagen is twee borden voor de bundelprijs.
 *
 * Dit bestand bevat alleen rekenwerk en geen productdata, zodat zowel de
 * winkelwagen in de browser als de checkout op de server dezelfde functie
 * gebruikt. Dat is precies het verschil dat niet mag bestaan: wat op het
 * scherm staat en wat Stripe int.
 */

/** Hoeveel borden er in een bundel gaan, en wat die samen kosten. */
export const BUNDEL_AANTAL = 2
export const BUNDEL_PRIJS = 49.99

/**
 * De productfamilie waarop de bundel geldt. `productFamilie()` in
 * lib/products.ts maakt van 'dog-decor' en 'cat-decor' allebei 'decor',
 * en dat is precies de bedoeling: honden- en kattenborden tellen samen.
 */
export const BUNDEL_FAMILIE = 'decor'

export interface BundelRegel {
  /** Prijs van één bord. */
  price: number
  quantity: number
}

export interface BundelKorting {
  /** Hoeveel complete bundels er in de winkelwagen zitten. */
  bundels: number
  /** Hoeveel borden er in totaal liggen, bundel of niet. */
  aantal: number
  /** Hoeveel borden er nog bij moeten voor de volgende bundel; 0 als er net een vol is. */
  nogNodig: number
  /** De korting in euro's, afgerond op hele centen. */
  amountOff: number
}

const LEEG: BundelKorting = { bundels: 0, aantal: 0, nogNodig: 0, amountOff: 0 }

function naarCenten(euro: number): number {
  return Math.round(euro * 100)
}

/**
 * De bundelkorting over de borden in een winkelwagen.
 *
 * De borden worden per stuk uitgeschreven en van duur naar goedkoop
 * gesorteerd, en dan per twee gegroepeerd. Dat sorteren is er voor de
 * klant: liggen er ooit borden met verschillende prijzen in de wagen,
 * dan gaan de twee duurste samen in de eerste bundel en is de korting
 * dus zo hoog mogelijk. Bij gelijke prijzen - de situatie van vandaag -
 * maakt het niets uit.
 *
 * Een bundel die duurder zou uitvallen dan de losse prijzen levert geen
 * negatieve korting op maar nul: de klant betaalt dan gewoon de losse
 * prijs.
 */
export function bundelKorting(regels: readonly BundelRegel[]): BundelKorting {
  const perStuk: number[] = []

  for (const regel of regels) {
    if (!Number.isFinite(regel.price) || regel.price <= 0) continue
    // Een gebroken of negatief aantal hoort niet in een winkelwagen te
    // zitten en telt hier dus ook niet mee.
    if (!Number.isInteger(regel.quantity) || regel.quantity <= 0) continue
    for (let i = 0; i < regel.quantity; i++) perStuk.push(naarCenten(regel.price))
  }

  if (perStuk.length === 0) return LEEG

  perStuk.sort((a, b) => b - a)

  const bundelCenten = naarCenten(BUNDEL_PRIJS)
  const bundels = Math.floor(perStuk.length / BUNDEL_AANTAL)
  let kortingCenten = 0
  for (let i = 0; i < bundels; i++) {
    const groep = perStuk.slice(i * BUNDEL_AANTAL, (i + 1) * BUNDEL_AANTAL)
    const samen = groep.reduce((t, c) => t + c, 0)
    if (samen > bundelCenten) kortingCenten += samen - bundelCenten
  }

  const rest = perStuk.length % BUNDEL_AANTAL
  return {
    bundels,
    aantal: perStuk.length,
    nogNodig: rest === 0 ? 0 : BUNDEL_AANTAL - rest,
    amountOff: kortingCenten / 100,
  }
}

/**
 * Bedrag zoals een klant het leest. Met Intl en niet met `formatPrice`
 * uit lib/business.ts, zodat dit bestand niets hoeft te importeren - zie
 * de toelichting bovenaan.
 */
function euro(bedrag: number): string {
  return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 })
    .format(bedrag)
    .replace(/ | /g, ' ')
}

/** "2 borden voor € 49,99", de aanbieding in één regel. */
export function bundelAanbieding(): string {
  return `${BUNDEL_AANTAL} borden voor ${euro(BUNDEL_PRIJS)}`
}

/**
 * Het label naast de kortingsregel in het overzicht, op de betaalpagina
 * van Stripe en in de mail. Met het aantal erin, zodat een klant met
 * vier borden ziet waar zijn bedrag vandaan komt.
 */
export function bundelLabel(bundels: number): string {
  const borden = bundels * BUNDEL_AANTAL
  return `Bundelkorting (${borden} borden voor ${euro(bundels * BUNDEL_PRIJS)})`
}

/** Herkenbaar in Stripe en in de mails, en geen bestaande kortingscode. */
export const BUNDEL_DISCOUNT_CODE = 'BORDENBUNDEL'
