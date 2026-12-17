export interface ProductVariant {
  id: string
  label: string
  /**
   * Verkoopprijs in euro's, of `null` zolang die nog niet vaststaat.
   *
   * `null` is geen randgeval dat ergens stilletjes 0 mag worden: een
   * variant zonder prijs is niet te bestellen, toont "Prijs volgt" in
   * plaats van een bedrag, en krijgt geen `offers` in de structured
   * data. Een verzonnen prijs in JSON-LD die afwijkt van wat de klant
   * afrekent, is voor Google een reden de hele vermelding te negeren.
   */
  price: number | null
  /** Ontbreekt bij producten die (nog) geen bol-listing hebben. */
  bolUrl?: string
  /**
   * EAN van de verpakking, zoals die ook op de bol-listing staat. Gaat
   * als `gtin13` mee in de structured data; hij staat bewust niet in de
   * zichtbare specificatietabel, want daar heeft een koper niets aan.
   */
  ean?: string
  image: string
  images?: string[]
  /**
   * Alt-tekst per foto, in dezelfde volgorde als `images`. Ontbreekt een
   * regel, dan valt de pagina terug op een beschrijving uit productnaam
   * en variant.
   */
  imageAlts?: string[]
  video?: string
  specs?: Record<string, string>
  /**
   * Real stock flag - drives both the Product JSON-LD `availability` value
   * and whether the variant can be added to the cart. Defaults to true via
   * `?? true` wherever it's read, since there's no inventory system behind
   * this yet and every existing variant is actually sellable; set to
   * `false` on a specific variant the moment it actually sells out.
   */
  inStock?: boolean
}

/**
 * Een kopje met tekst op de productpagina. Bedoeld voor producten met
 * veel uit te leggen - "Geschikt voor", "Batterij vervangen" - zodat de
 * beschrijving geen muur tekst wordt. Een sectie heeft een body, een
 * lijst, of allebei.
 */
export interface ProductSection {
  title: string
  body?: string
  items?: string[]
  /** Genummerde lijst in plaats van bolletjes, voor stappenplannen. */
  ordered?: boolean
}

export interface Product {
  slug: string
  name: string
  category: ProductCategory
  description: string
  shortDescription: string
  features: string[]
  badge?: 'bestseller' | 'new' | 'sale'
  /** Extra uitleg onder de voordelen, in losse kopjes. */
  sections?: ProductSection[]
  /** Wat er in de doos zit. */
  included?: string[]
  /** Eén regel over wat er juist niet bij zit. */
  notIncluded?: string
  /** Waarschuwing die de bezoeker op de pagina moet kunnen lezen. */
  safetyNote?: string
  /**
   * Titel voor de <title>-tag als de productnaam zelf te kort of te vaag
   * is om op te zoeken. Zonder deze valt de pagina terug op `name`.
   * Houd hem onder ~40 tekens: het sjabloon plakt er " | Daily Pet
   * Goods" achter.
   */
  seoTitle?: string
  /**
   * Dezelfde artikel in een andere kleur.
   *
   * Producten met dezelfde `group` houden elk hun eigen pagina, hun
   * eigen naam en hun eigen kaart in het overzicht - zo blijft elke
   * kleur vindbaar in plaats van verstopt achter een keuzerondje - en
   * tonen elkaar bovenaan als kleurkeuze. Zie `colorSiblings` in
   * lib/products.ts.
   */
  color?: {
    /** Gedeelde sleutel; alleen producten met dezelfde sleutel horen bij elkaar. */
    group: string
    /** De kleur zoals hij in de kiezer staat: "Blauw". */
    label: string
    /** Het bolletje in de kiezer, als hex. Uit de productfoto gehaald. */
    swatch: string
  }
  /**
   * Het kopje boven de variantkiezer. Standaard "Kies een optie"; bij een
   * product waar de varianten maten zijn en er ook een kleurrij boven
   * staat, leest "Maat" een stuk duidelijker.
   */
  variantTitle?: string
  /**
   * Pre-order: de datum waarop dit product de deur uit kan, met expliciete
   * tijdzone-offset (`2026-12-04T00:00:00+01:00`). Zolang die datum in de
   * toekomst ligt, is het product gewoon te bestellen en te betalen, maar
   * belooft de site nergens dat het vandaag verzonden wordt.
   *
   * Na de datum doet dit veld niets meer - zie lib/preorder.ts - dus het
   * hoeft op de dag zelf niet te worden weggehaald. Niet te verwarren met
   * `inStock` op de variant: dat is de schakelaar die bestellen echt
   * tegenhoudt.
   */
  shipsFrom?: string
  /**
   * Concept of niet. Ontbreekt dit veld, dan staat het product gewoon in
   * de winkel - zo blijft alles wat er al was ongewijzigd.
   *
   * `false` haalt het product uit `products` in lib/products.ts, en
   * daarmee in één klap overal: geen kaart, geen eigen pagina (dus een
   * 404 in plaats van een stille pagina), niet in de sitemap, niet in
   * "anderen keken ook naar", en niet af te rekenen - `getVariantById`
   * vindt de varianten dan ook niet meer. Dat laatste is het punt: een
   * product dat nog niet af is, mag ook niet via een directe POST naar
   * de checkout te koop zijn.
   */
  published?: boolean
  /**
   * De kleur achter de productfoto's, op de kaart en in de galerij.
   *
   * Standaard het warme beige van de rest van de winkel. 'wit' is voor
   * foto's die zelf al een witte rand hebben - de metalen wandborden
   * hebben zuiver witte hoeken en ophanggaatjes, en die vallen op beige
   * op als witte vlekken.
   *
   * 'wit' tekent de paginakleur #FAFAF7 en niet #FFFFFF. Tegen zuiver
   * wit zou bij het ene liggende bord de witte balk boven en onder de
   * foto juist weer een zichtbaar blok worden; tegen de paginakleur
   * verdwijnt die, en het verschil met het wit van de foto zelf is te
   * klein om te zien.
   */
  fotoAchtergrond?: 'beige' | 'wit'
  /**
   * De fabrikant, als die een andere partij is dan de winkel zelf. Gaat
   * alleen mee in de structured data (schema.org `manufacturer`) en komt
   * niet op de pagina te staan.
   *
   * Zonder dit veld noemt de structured data alleen `brand`, precies
   * zoals hiervoor.
   */
  manufacturer?: string
  /**
   * Kleine uitsnede van de hoofdfoto, voor rijtjes miniaturen.
   *
   * Nodig omdat de beeldoptimalisatie uit staat (zie next.config.ts):
   * zonder dit zou een rij van vierendertig miniaturen van 56 pixels
   * vierendertig foto's van 1024 pixels downloaden.
   */
  miniatuur?: string
  /**
   * Toont bovenaan de pagina een rijtje miniaturen van de andere
   * producten uit dezelfde categorie.
   *
   * Voor een artikel dat in tientallen ontwerpen bestaat - de metalen
   * wandborden - want dan is "welke rassen hebben jullie nog meer" de
   * eerste vraag van de bezoeker. Bij een categorie waar de producten
   * echt van elkaar verschillen, zoals de voerbakken, zou zo'n rijtje
   * alleen maar afleiden; die houden het aan "Anderen keken ook naar"
   * onderaan.
   */
  toonAndereOntwerpen?: boolean
  variants: ProductVariant[]
}

export type ProductCategory =
  | 'dog-feeding'
  | 'cat-feeding'
  | 'dog-beds'
  | 'dog-travel'
  | 'dog-outdoor'
  | 'cat-outdoor'
  | 'dog-clothing'
  | 'cat-clothing'
  | 'cat-play'
  | 'dog-care'
  | 'cat-care'
  /** Verlichting en uitrusting voor het uitlaten zelf, niet voor de auto. */
  | 'dog-walking'
  /** Serves dogs and cats both, so it shows on /honden as well as /katten. */
  | 'pet-care'
  /** Draagtassen en vervoer; net als pet-care voor hond en kat samen. */
  | 'pet-travel'
  /**
   * Wanddecoratie. Bewust gesplitst in hond en kat, net als de kleding:
   * een bord met een kat hoort op /katten en niet op /honden.
   */
  | 'dog-decor'
  | 'cat-decor'

export interface Category {
  id: ProductCategory
  name: string
  slug: string
  description: string
  image: string
  productCount?: number
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  image: string
  publishedAt: string
  readTime: number
  tags: string[]
}
