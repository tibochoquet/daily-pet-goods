import type { Product, ProductVariant } from './types'
import { bundelAanbieding } from './bordenBundel'

/**
 * De metalen tekstborden met honden en katten.
 *
 * Zesenveertig borden die alleen verschillen in het dier op de foto en
 * de tekst eronder: verder zijn ze identiek van opbouw, prijs en
 * opmaak. Daarom staan ze hier als tabel met één bouwfunctie en niet
 * als zesenveertig losse productblokken in lib/products.ts. Een regel
 * per bord is te overzien; zesenveertig keer hetzelfde blok met één
 * woord verschil niet, en bij een wijziging aan de tekst zou je er dan
 * gegarandeerd een paar vergeten.
 *
 * De borden komen van Daily Life Goods en worden onder Daily Pet Goods
 * verkocht; zie `FABRIKANT` hieronder.
 */

/** Zet dit op `true` zodra de borden in de winkel mogen staan. */
const WANDBORDEN_LIVE = true

/**
 * De maten van de borden.
 *
 * Eén plek, want ze zijn voor alle vierkante borden gelijk. Zolang een
 * maat `null` is, laat de pagina de regel "Afmetingen" gewoon weg - er
 * staat dan dus geen half ingevulde of verzonnen maat bij een klant op
 * het scherm.
 *
 * Het liggende bord (Shih Tzu, ongeveer 3:2) kan per definitie geen
 * 30 x 30 zijn en wacht nog op zijn eigen maat.
 */
const AFMETING_VIERKANT: string | null = '30 x 30 cm'
const AFMETING_LIGGEND: string | null = null

/**
 * De prijs van één bord.
 *
 * Twee borden samen zijn goedkoper, maar dat is geen tweede variant van
 * dit product: van elk ontwerp is er maar één exemplaar, dus twee keer
 * hetzelfde bord is niet te leveren. De bundel geldt over de borden in
 * de winkelwagen samen - hond en kat door elkaar - en staat in
 * lib/bordenBundel.ts.
 */
const PRIJS_PER_STUK = 34.99

/**
 * De fabrikant in de structured data. Bewust met spaties geschreven:
 * "Daily Life Goods", niet "Daily Lifegoods".
 */
const FABRIKANT = 'Daily Life Goods'

/**
 * De vaste regels op de borden. Bij een hondenbord maakt de onderste
 * regel de zin af ("... without a Border Collie"); bij een kattenbord
 * staat de rasnaam er als los label onder.
 */
const TEKST_HOND = 'A house is not a home without a'
const TEKST_KAT = "I'm not crazy, my reality is just different to yours"

interface BordRij {
  slug: string
  naam: string
  soort: 'hond' | 'kat'
  /** Het dier op de foto, zoals het in de beschrijving en de alt-tekst komt te staan. */
  fotoRas: string
  /** De onderste regel, exact zoals hij gedrukt is - inclusief fouten. */
  bodem: string
  /** Diezelfde regel in gewone schrijfwijze, voor in de zin op een hondenbord. */
  bodemNat?: string
  /**
   * `false` als er een fout op het bord staat. Dan citeren we de
   * gedrukte tekst niet in de beschrijving en de alt-tekst, maar
   * beschrijven we alleen wat er te zien is: de foto laat de tekst zelf
   * al zien, en de fout naschrijven zou hem in de zoekresultaten en in
   * voorleessoftware verspreiden. Titel en URL houden sowieso de juiste
   * rasnaam.
   */
  citeerbaar?: boolean
  /** Het enige niet-vierkante bord. */
  liggend?: boolean
  /** Zet op `true` zodra een bord op is; dan is hij niet meer te bestellen. */
  uitverkocht?: boolean
}

const RIJEN: BordRij[] = [
  { slug: 'metalen-tekstbord-zwart-witte-kat', naam: 'Metalen tekstbord Zwart-witte kat', soort: 'kat', fotoRas: 'zwart-witte kat', bodem: 'BLACK&WHITE' },
  { slug: 'metalen-tekstbord-border-collie', naam: 'Metalen tekstbord Border Collie', soort: 'hond', fotoRas: 'Border Collie', bodem: 'BORDER COLLIE', bodemNat: 'Border Collie' },
  { slug: 'metalen-tekstbord-rottweiler', naam: 'Metalen tekstbord Rottweiler', soort: 'hond', fotoRas: 'Rottweiler', bodem: 'POTTWEILER', bodemNat: 'Rottweiler', citeerbaar: false },
  { slug: 'metalen-tekstbord-burmese', naam: 'Metalen tekstbord Burmese', soort: 'kat', fotoRas: 'Burmese', bodem: 'BURMESE' },
  { slug: 'metalen-tekstbord-bengaalse-kat', naam: 'Metalen tekstbord Bengaalse kat', soort: 'kat', fotoRas: 'Bengaalse kat', bodem: 'BENGAL CATS' },
  { slug: 'metalen-tekstbord-west-highland-terrier', naam: 'Metalen tekstbord West Highland Terrier', soort: 'hond', fotoRas: 'West Highland Terrier', bodem: 'WEST HIGHLAND TERRIER', bodemNat: 'West Highland Terrier' },
  { slug: 'metalen-tekstbord-blauwgrijze-kat', naam: 'Metalen tekstbord Blauwgrijze kat', soort: 'kat', fotoRas: 'blauwgrijze kat', bodem: 'BLUE CATS' },
  { slug: 'metalen-tekstbord-ragdoll', naam: 'Metalen tekstbord Ragdoll', soort: 'kat', fotoRas: 'Ragdoll', bodem: 'RAGDOLL' },
  { slug: 'metalen-tekstbord-greyhound', naam: 'Metalen tekstbord Greyhound', soort: 'hond', fotoRas: 'Greyhound', bodem: 'GREYHOUND', bodemNat: 'Greyhound' },
  { slug: 'metalen-tekstbord-duitse-herder-tong-uit', naam: 'Metalen tekstbord Duitse Herder (tong uit)', soort: 'hond', fotoRas: 'Duitse Herder', bodem: 'GERMAN SHEPGERO', bodemNat: 'German Shepherd', citeerbaar: false },
  { slug: 'metalen-tekstbord-cocker-spaniel', naam: 'Metalen tekstbord Cocker Spaniel', soort: 'hond', fotoRas: 'Cocker Spaniel', bodem: 'COCKER SPANIEL', bodemNat: 'Cocker Spaniel' },
  { slug: 'metalen-tekstbord-labrador-zwart', naam: 'Metalen tekstbord Labrador (zwart)', soort: 'hond', fotoRas: 'zwarte Labrador', bodem: 'LABRADOR', bodemNat: 'Labrador' },
  { slug: 'metalen-tekstbord-franse-bulldog', naam: 'Metalen tekstbord Franse Bulldog', soort: 'hond', fotoRas: 'Franse Bulldog', bodem: 'FRENCH BULLDOG', bodemNat: 'French Bulldog' },
  { slug: 'metalen-tekstbord-cavalier-king-charles-spaniel', naam: 'Metalen tekstbord Cavalier King Charles Spaniel', soort: 'hond', fotoRas: 'Cavalier King Charles Spaniel', bodem: 'CAVELIER KING CHARLES SPANIEL', bodemNat: 'Cavalier King Charles Spaniel', citeerbaar: false },
  { slug: 'metalen-tekstbord-boxer', naam: 'Metalen tekstbord Boxer', soort: 'hond', fotoRas: 'Boxer', bodem: 'BOXER', bodemNat: 'Boxer' },
  { slug: 'metalen-tekstbord-weimaraner', naam: 'Metalen tekstbord Weimaraner', soort: 'hond', fotoRas: 'bruine Weimaranerpup', bodem: 'WEIMATANER', bodemNat: 'Weimaraner', citeerbaar: false },
  { slug: 'metalen-tekstbord-shih-tzu', naam: 'Metalen tekstbord Shih Tzu', soort: 'hond', fotoRas: 'Shih Tzu', bodem: 'SHIH TZU', bodemNat: 'Shih Tzu' },
  { slug: 'metalen-tekstbord-border-terrier', naam: 'Metalen tekstbord Border Terrier', soort: 'hond', fotoRas: 'Border Terrier', bodem: 'BORDER TERRIER', bodemNat: 'Border Terrier' },
  { slug: 'metalen-tekstbord-bull-terrier', naam: 'Metalen tekstbord Bull Terrier', soort: 'hond', fotoRas: 'Bull Terrier', bodem: 'BULL TERRIER', bodemNat: 'Bull Terrier' },
  { slug: 'metalen-tekstbord-yorkshire-terrier', naam: 'Metalen tekstbord Yorkshire Terrier', soort: 'hond', fotoRas: 'Yorkshire Terrier', bodem: 'YORKSHIRE TERRIER', bodemNat: 'Yorkshire Terrier' },
  { slug: 'metalen-tekstbord-cockapoo-lichtbruin', naam: 'Metalen tekstbord Cockapoo (lichtbruin)', soort: 'hond', fotoRas: 'lichtbruine Cockapoo', bodem: 'COCKAPOO', bodemNat: 'Cockapoo' },
  { slug: 'metalen-tekstbord-staffordshire-bull-terrier-bruin-wit', naam: 'Metalen tekstbord Staffordshire Bull Terrier (bruin-wit)', soort: 'hond', fotoRas: 'Staffordshire Bull Terrier', bodem: 'STAFFORDSHIRE BULL TERRIER', bodemNat: 'Staffordshire Bull Terrier' },
  { slug: 'metalen-tekstbord-schnauzer', naam: 'Metalen tekstbord Schnauzer', soort: 'hond', fotoRas: 'Schnauzer', bodem: 'SCHNAUZER', bodemNat: 'Schnauzer' },
  { slug: 'metalen-tekstbord-whippet', naam: 'Metalen tekstbord Whippet', soort: 'hond', fotoRas: 'Whippet', bodem: 'WHIPPET', bodemNat: 'Whippet' },
  { slug: 'metalen-tekstbord-labrador-geel', naam: 'Metalen tekstbord Labrador (geel)', soort: 'hond', fotoRas: 'gele Labrador', bodem: 'LABRADOR', bodemNat: 'Labrador' },
  { slug: 'metalen-tekstbord-poedel', naam: 'Metalen tekstbord Poedel', soort: 'hond', fotoRas: 'Poedel', bodem: 'POODLE', bodemNat: 'Poodle' },
  { slug: 'metalen-tekstbord-engelse-bulldog', naam: 'Metalen tekstbord Engelse Bulldog', soort: 'hond', fotoRas: 'Engelse Bulldog', bodem: 'ENGLISH BULLDOG', bodemNat: 'English Bulldog', citeerbaar: false },
  { slug: 'metalen-tekstbord-welsh-corgi', naam: 'Metalen tekstbord Welsh Corgi', soort: 'hond', fotoRas: 'Welsh Corgi', bodem: 'WELSH CORGI', bodemNat: 'Welsh Corgi' },
  { slug: 'metalen-tekstbord-dalmatier', naam: 'Metalen tekstbord Dalmatiër', soort: 'hond', fotoRas: 'Dalmatiër', bodem: 'DALMATIAN', bodemNat: 'Dalmatian' },
  { slug: 'metalen-tekstbord-maine-coon', naam: 'Metalen tekstbord Maine Coon', soort: 'kat', fotoRas: 'Maine Coon', bodem: 'MAINE COON' },
  { slug: 'metalen-tekstbord-labrador-chocolade', naam: 'Metalen tekstbord Labrador (chocolade)', soort: 'hond', fotoRas: 'chocoladebruine Labrador', bodem: 'CHOCOLATE LABRADOR', bodemNat: 'Chocolate Labrador' },
  { slug: 'metalen-tekstbord-cockapoo-zwart', naam: 'Metalen tekstbord Cockapoo (zwart)', soort: 'hond', fotoRas: 'zwarte Cockapoo', bodem: 'COCKAPOO', bodemNat: 'Cockapoo' },
  { slug: 'metalen-tekstbord-staffordshire-bull-terrier-wit-oranje', naam: 'Metalen tekstbord Staffordshire Bull Terrier (wit-oranje)', soort: 'hond', fotoRas: 'wit-oranje Staffordshire Bull Terrier', bodem: 'STAFFORDSHIRE BULL TERRIER', bodemNat: 'Staffordshire Bull Terrier' },
  { slug: 'metalen-tekstbord-chihuahua', naam: 'Metalen tekstbord Chihuahua', soort: 'hond', fotoRas: 'Chihuahua', bodem: 'CHIHUAHUA', bodemNat: 'Chihuahua' },
  { slug: 'metalen-tekstbord-shih-tzu-liggend', naam: 'Metalen tekstbord Shih Tzu (liggend)', soort: 'hond', fotoRas: 'Shih Tzu', bodem: 'SHIH TZU', bodemNat: 'Shih Tzu', liggend: true },
  { slug: 'metalen-tekstbord-golden-retriever', naam: 'Metalen tekstbord Golden Retriever', soort: 'hond', fotoRas: 'Golden Retriever', bodem: 'GOLDEN RETRIEVER', bodemNat: 'Golden Retriever' },
  { slug: 'metalen-tekstbord-mopshond', naam: 'Metalen tekstbord Mopshond', soort: 'hond', fotoRas: 'Mopshond', bodem: 'PUG', bodemNat: 'Pug' },
  { slug: 'metalen-tekstbord-jack-russell', naam: 'Metalen tekstbord Jack Russell', soort: 'hond', fotoRas: 'Jack Russell', bodem: 'JACK RUSSELL', bodemNat: 'Jack Russell' },
  { slug: 'metalen-tekstbord-staffy-pup', naam: 'Metalen tekstbord Staffy (pup)', soort: 'hond', fotoRas: 'Staffy-pup', bodem: 'STAFFY', bodemNat: 'Staffy' },
  { slug: 'metalen-tekstbord-duitse-herder-mond-dicht', naam: 'Metalen tekstbord Duitse Herder (mond dicht)', soort: 'hond', fotoRas: 'Duitse Herder', bodem: 'GERMAN SHEPHERD', bodemNat: 'German Shepherd' },
  { slug: 'metalen-tekstbord-perzische-kat', naam: 'Metalen tekstbord Perzische kat', soort: 'kat', fotoRas: 'Perzische kat', bodem: 'PERSIAN' },
  { slug: 'metalen-tekstbord-dobermann', naam: 'Metalen tekstbord Dobermann', soort: 'hond', fotoRas: 'Dobermann', bodem: 'DOBERMAN PINSCHER', bodemNat: 'Doberman Pinscher' },
  { slug: 'metalen-tekstbord-rode-kat-liggend', naam: 'Metalen tekstbord Rode kat (liggend)', soort: 'kat', fotoRas: 'rode kat', bodem: 'GINGER CATS' },
  { slug: 'metalen-tekstbord-zwarte-kat', naam: 'Metalen tekstbord Zwarte kat', soort: 'kat', fotoRas: 'zwarte kat', bodem: 'BLACK CATS' },
  { slug: 'metalen-tekstbord-witte-kat', naam: 'Metalen tekstbord Witte kat', soort: 'kat', fotoRas: 'witte kat', bodem: 'WHITE CATS' },
  { slug: 'metalen-tekstbord-rode-kat-portret', naam: 'Metalen tekstbord Rode kat (portret)', soort: 'kat', fotoRas: 'rode kat', bodem: 'GINGER CATS' },]

function afmeting(rij: BordRij): string | null {
  return rij.liggend ? AFMETING_LIGGEND : AFMETING_VIERKANT
}

/** De specificaties. Alleen wat we echt weten; een onbekende maat valt weg. */
function specs(rij: BordRij): Record<string, string> {
  const maat = afmeting(rij)
  return {
    ...(maat ? { Afmetingen: maat } : {}),
    Vorm: rij.liggend ? 'liggend' : 'vierkant',
    Materiaal: 'metaal',
    'Afgeronde hoeken': 'ja',
    Ophanggaatjes: '4, in de hoeken',
  }
}

/** De gedrukte tekst als lopende zin, of `null` bij een bord met een fout erop. */
function bordtekst(rij: BordRij): string | null {
  if (rij.citeerbaar === false) return null
  return rij.soort === 'hond' ? `${TEKST_HOND} ${rij.bodemNat ?? rij.bodem}` : TEKST_KAT
}

function beschrijving(rij: BordRij): string {
  const staart =
    'Het bord heeft afgeronde hoeken en vier gaatjes in de hoeken om het op te hangen.'
  const tekst = bordtekst(rij)
  if (tekst === null) {
    return (
      `Metalen wandbord in vintage stijl met een foto van een ${rij.fotoRas} en een Engelse ` +
      `tekst, die je op de foto kunt lezen. ${staart}`
    )
  }
  if (rij.soort === 'kat') {
    return (
      `Metalen wandbord in vintage stijl met een foto van een ${rij.fotoRas} en de tekst ` +
      `"${tekst}", met onderaan "${rij.bodem}". ${staart}`
    )
  }
  return (
    `Metalen wandbord in vintage stijl met een foto van een ${rij.fotoRas} en de tekst ` +
    `"${tekst}". ${staart}`
  )
}

function altTekst(rij: BordRij): string {
  const tekst = bordtekst(rij)
  if (tekst === null) return `Metalen wandbord in vintage stijl met een foto van een ${rij.fotoRas}`
  return `Metalen wandbord met een ${rij.fotoRas} en de tekst ${tekst}`
}

function kenmerken(rij: BordRij): string[] {
  const maat = afmeting(rij)
  return [
    `Metalen wandbord in vintage stijl met een foto van een ${rij.fotoRas}.`,
    ...(maat ? [`Formaat ${maat}.`] : []),
    'Afgeronde hoeken en vier gaatjes in de hoeken om het op te hangen.',
    `${bundelAanbieding()}: de korting valt vanzelf in je winkelwagen, ook bij een hondenbord en een kattenbord door elkaar.`,
  ]
}

/**
 * Eén variant per bord, want er valt niets te kiezen: één ontwerp, één
 * prijs. Het label komt op de bon van Stripe en in de bestelmail te
 * staan achter de productnaam, dus daar staat de maat - net als bij de
 * andere producten met één variant.
 *
 * Het id houdt het achtervoegsel `-1` dat er bij het aanmaken op zat.
 * Dat is geen schoonheid maar veiligheid: een winkelwagen die in de
 * browser van een bezoeker staat, verwijst naar dat id.
 */
function varianten(rij: BordRij): ProductVariant[] {
  const maat = afmeting(rij)
  return [
    {
      id: `${rij.slug}-1`,
      label: maat ?? (rij.liggend ? 'Liggend formaat' : 'Vierkant'),
      price: PRIJS_PER_STUK,
      image: `/assets/products/${rij.slug}/img_1.jpg`,
      imageAlts: [altTekst(rij)],
      specs: specs(rij),
      ...(rij.uitverkocht ? { inStock: false } : {}),
    },
  ]
}

export const wandborden: Product[] = RIJEN.map((rij) => ({
  slug: rij.slug,
  name: rij.naam,
  category: rij.soort === 'hond' ? 'dog-decor' : 'cat-decor',
  description: beschrijving(rij),
  shortDescription: `Metalen wandbord in vintage stijl met een ${rij.fotoRas}. ${bundelAanbieding()}.`,
  features: kenmerken(rij),
  badge: 'new',
  published: WANDBORDEN_LIVE,
  // De hoeken en de ophanggaatjes van deze foto's zijn zuiver wit; op
  // het gewone beige zouden dat vier witte vlekken zijn.
  fotoAchtergrond: 'wit',
  manufacturer: FABRIKANT,
  miniatuur: `/assets/products/${rij.slug}/thumb.jpg`,
  // Zesenveertig borden die alleen in hun ras verschillen: "staat mijn
  // ras erbij" is hier de eerste vraag, dus die hoort boven de knop en
  // niet onderaan de pagina.
  toonAndereOntwerpen: true,
  variants: varianten(rij),
}))
