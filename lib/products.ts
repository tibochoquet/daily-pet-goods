import type { Product, Category, ProductCategory, ProductVariant } from './types'
import { wandborden } from './wandborden'

/**
 * Product data mirrored from the Daily Lifegoods bol.com listings.
 * Conventions, so a refresh stays consistent:
 *  - `images` are in bol's own carousel order; images[0] is the photo bol
 *    shows first (the pet-with-product shot on a light background).
 *  - `label` is bol's own size/variant name, nothing invented. Where bol
 *    has no size attribute the distinguishing dimension or colour is used.
 *  - Prices are the live per-variant bol prices, not the family low price.
 */
/**
 * De producten zoals ze hier staan opgeschreven. Niet rechtstreeks
 * gebruiken: `products` hieronder is de lijst die de winkel toont, en
 * die laat concepten weg.
 */
const opgeschrevenProducten: Product[] = [
  {
    slug: "verhoogde-hondenbak",
    name: "Verhoogde Hondenbak",
    category: "dog-feeding",
    description: "Geef jouw hond een comfortabele en stijlvolle eetplek met deze verhoogde hondenbak. Deze houten voerstandaard met twee roestvrijstalen bakken zorgt voor een comfortabele eet- en drinkhouding tijdens dagelijks gebruik. Dankzij het stabiele ontwerp met antislip blijft de voerbak goed staan en helpt hij verschuiven tijdens het eten en drinken te voorkomen. De uitneembare RVS bakken zijn roestvrij en eenvoudig schoon te maken, geschikt voor droogvoer, natvoer en water. Verkrijgbaar in drie maten. Kies de maat op basis van het daadwerkelijke formaat van jouw hond; ras en leeftijd zijn slechts een indicatie.",
    shortDescription: "Verhoogde voerbak van hout met twee roestvrijstalen bakken, in drie maten.",
    features: [
      "Comfortabele eetpositie: de verhoogde voerbak ondersteunt een comfortabele houding tijdens het eten en drinken.",
      "Stabiel en antislip: de stevige standaard blijft goed staan tijdens gebruik.",
      "Hygiënisch en eenvoudig schoon te maken: twee uitneembare RVS bakken, roestvrij en gemakkelijk te reinigen.",
      "Stevige houten standaard: de combinatie van hout en RVS zorgt voor een duurzame en stijlvolle voerplek.",
      "Stijlvol design: het moderne houten ontwerp past mooi in verschillende interieurstijlen.",
    ],
    badge: 'bestseller',
    variants: [
      {
        id: "9300000271745950",
        label: "S",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000271745950",
        specs: { "Afmetingen standaard": "32 x 17 x 10 cm", "Inhoud": "2 x 0,3 liter", "Materiaal standaard": "hout", "Materiaal bakken": "roestvrij staal (RVS)", "Antislip": "ja" },
        image: "/assets/products/9300000271745950/img_1.jpg",
        images: [
          "/assets/products/9300000271745950/img_1.jpg",
          "/assets/products/9300000271745950/img_2.jpg",
          "/assets/products/9300000271745950/img_3.jpg",
          "/assets/products/9300000271745950/img_4.jpg",
          "/assets/products/9300000271745950/img_5.jpg",
          "/assets/products/9300000271745950/img_6.jpg",
          "/assets/products/9300000271745950/img_7.jpg",
          "/assets/products/9300000271745950/img_8.jpg",
          "/assets/products/9300000271745950/img_9.jpg",
          "/assets/products/9300000271745950/img_10.jpg",
        ],
      },
      {
        id: "9300000271740188",
        label: "M",
        price: 49.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000271740188",
        specs: { "Afmetingen standaard": "40 x 21 x 12 cm", "Inhoud": "2 x 0,8 liter", "Materiaal standaard": "hout", "Materiaal bakken": "roestvrij staal (RVS)", "Antislip": "ja" },
        image: "/assets/products/9300000271740188/img_1.jpg",
        images: [
          "/assets/products/9300000271740188/img_1.jpg",
          "/assets/products/9300000271740188/img_2.jpg",
          "/assets/products/9300000271740188/img_3.jpg",
          "/assets/products/9300000271740188/img_4.jpg",
          "/assets/products/9300000271740188/img_5.jpg",
          "/assets/products/9300000271740188/img_6.jpg",
          "/assets/products/9300000271740188/img_7.jpg",
          "/assets/products/9300000271740188/img_8.jpg",
          "/assets/products/9300000271740188/img_9.jpg",
        ],
      },
      {
        id: "9300000279049983",
        label: "L",
        price: 59.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000279049983",
        specs: { "Afmetingen standaard": "50 x 27 x 16 cm", "Inhoud": "2 x 1,7 liter", "Materiaal standaard": "hout", "Materiaal bakken": "roestvrij staal (RVS)", "Antislip": "ja" },
        image: "/assets/products/9300000279049983/img_1.jpg",
        images: [
          "/assets/products/9300000279049983/img_1.jpg",
          "/assets/products/9300000279049983/img_2.jpg",
          "/assets/products/9300000279049983/img_3.jpg",
          "/assets/products/9300000279049983/img_4.jpg",
          "/assets/products/9300000279049983/img_5.jpg",
          "/assets/products/9300000279049983/img_6.jpg",
          "/assets/products/9300000279049983/img_7.jpg",
          "/assets/products/9300000279049983/img_8.jpg",
          "/assets/products/9300000279049983/img_9.jpg",
        ],
      },
    ],
  },
  /**
   * Bamboe voerbakstandaard, november 2026. Op bol staat hij twee keer:
   * een hondenversie en een kattenversie met een eigen EAN. Het is
   * fysiek hetzelfde product, dus de maten en de inhoud zijn gelijk - de
   * hoofdfoto en de gebruiksfoto verschillen.
   */
  {
    slug: "verhoogde-voerbak-bamboe-hond",
    // Uit het assortiment per 17 december 2026. Blijft hier staan en gaat niet weg: het product is
    // verkocht, en lib/orderEmailData.ts zoekt de regels van een oude
    // bestelling hierin op. Weghalen betekent een bestelbevestiging
    // zonder productnaam. De oude URL wijst door; zie next.config.ts.
    published: false,
    name: "Verhoogde Hondenvoerbak Bamboe",
    category: "dog-feeding",
    description: "Een handgemaakte voerbakstandaard van onbehandeld bamboe met twee uitneembare RVS bakjes. Het blad staat schuin naar voren: de voorkant is 10 cm hoog en de achterkant 12 cm, zodat de bakjes naar je hond toe kantelen. Door de lage standaard hoeft een kleine hond niet diep te bukken bij het eten. Het blad meet 34,5 bij 16 cm en de twee bakjes zijn 14 cm in doorsnee en 4 cm diep, goed voor 250 ml per bakje. Het bamboe is niet gelakt en de poten zijn met de hand vastgeschroefd. Er zitten een kruiskopsleutel en zelfklevende viltjes bij, zodat je de poten los kunt draaien en de vloer kunt beschermen tegen krassen.",
    shortDescription: "Handgemaakte bamboe voerbakstandaard die schuin naar voren staat, met twee uitneembare RVS bakjes van 250 ml. Voor kleine honden.",
    features: [
      "Schuin naar voren: de voorkant is 2 cm lager dan de achterkant, zodat de bakjes naar je hond toe kantelen.",
      "Twee uitneembare RVS bakjes van 14 cm doorsnee en 4 cm diep, elk goed voor 250 ml.",
      "Handgemaakt van bamboe dat niet gelakt is.",
      "Poten met de hand vastgeschroefd, met kruiskopsleutel om ze los te draaien.",
      "Zelfklevende viltjes meegeleverd, tegen krassen op de vloer.",
      "Compact blad van 34,5 bij 16 cm, voor kleine honden.",
    ],
    badge: 'new',
    included: [
      "1x voerbakstandaard van bamboe met twee RVS bakjes.",
      "1x kruiskopsleutel om de poten los te draaien.",
      "Zelfklevende viltjes voor onder de poten.",
    ],
    variants: [
      {
        id: "verhoogde-voerbak-bamboe-hond",
        ean: "6156813438494",
        label: "34,5 x 16 cm",
        price: 44.99,
        specs: {"Afmetingen blad": "34,5 x 16 cm", "Hoogte": "10 cm voor, 12 cm achter", "Materiaal standaard": "bamboe, niet gelakt", "Materiaal bakjes": "roestvrij staal (RVS)", "Aantal bakjes": "2", "Doorsnee bakjes": "14 cm", "Diepte bakjes": "4 cm", "Inhoud per bakje": "250 ml", "Bakjes uitneembaar": "ja", "Handgemaakt": "ja", "Geschikt voor": "kleine honden"},
        image: "/assets/products/verhoogde-voerbak-bamboe-hond/img_1.jpg",
        images: [
          "/assets/products/verhoogde-voerbak-bamboe-hond/img_1.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-hond/img_2.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-hond/img_3.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-hond/img_4.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-hond/img_5.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-hond/img_6.jpg",
        ],
        imageAlts: [
          "Kleine hond eet uit de bamboe voerbakstandaard met twee RVS bakjes",
          "De afmetingen: blad van 34,5 bij 16 cm, bakjes van 14 cm doorsnee en 250 ml per bakje",
          "De standaard staat schuin naar voren: 10 cm hoog aan de voorkant, 12 cm aan de achterkant",
          "Kleine hond eet uit de standaard in de woonkamer",
          "Details: de poten zijn aan de onderkant vastgeschroefd, de RVS bakjes zijn uitneembaar en er zitten viltjes tegen krassen onder",
          "Wat er in de verpakking zit: de standaard met twee RVS bakjes, een kruiskopsleutel en zelfklevende viltjes",
        ],
      },
    ],
  },
  {
    slug: "dubbele-voerbak-metaal",
    name: "Dubbele Voerbak Metaal",
    category: "dog-feeding",
    description: "Geef jouw hond of kat een praktische en stijlvolle eetplek met deze dubbele voerbak. Deze voerbak bestaat uit een stevig metalen frame met twee uitneembare RVS bakken, die je kunt gebruiken voor voer en water of voor twee verschillende soorten voeding. De roestvrijstalen bakken zijn hygiënisch, eenvoudig schoon te maken en geschikt voor dagelijks gebruik. Het stevige metalen frame zorgt voor extra stabiliteit tijdens het eten en drinken. Verkrijgbaar in twee maten.",
    shortDescription: "Dubbele voerbak met metalen frame en uitneembare RVS bakken, in twee maten.",
    features: [
      "Dubbele voer- en drinkbak: twee bakken voor bijvoorbeeld voer en water.",
      "Stevig metalen frame: de stevige constructie zorgt voor stabiliteit tijdens het eten en drinken.",
      "Uitneembare RVS bakken: hygiënisch, roestvrij en eenvoudig schoon te maken.",
      "Praktisch in gebruik: de bakken zijn eenvoudig uit het frame te nemen voor vullen en reinigen.",
      "Modern design: het metalen frame met RVS bakken past in vrijwel ieder interieur.",
    ],
    variants: [
      {
        id: "9300000318561941",
        label: "S",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318561941",
        specs: { "Afmetingen": "29 x 15 x 8 cm", "Inhoud": "2 x 0,3 liter", "Materiaal frame": "metaal", "Materiaal bakken": "roestvrij staal (RVS)", "Aantal bakken": "2" },
        image: "/assets/products/9300000318561941/img_1.jpg",
        images: [
          "/assets/products/9300000318561941/img_1.jpg",
          "/assets/products/9300000318561941/img_2.jpg",
          "/assets/products/9300000318561941/img_3.jpg",
          "/assets/products/9300000318561941/img_4.jpg",
          "/assets/products/9300000318561941/img_5.jpg",
          "/assets/products/9300000318561941/img_6.jpg",
          "/assets/products/9300000318561941/img_7.jpg",
          "/assets/products/9300000318561941/img_8.jpg",
        ],
      },
      {
        id: "9300000318638430",
        label: "L",
        price: 69.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318638430",
        specs: { "Afmetingen": "47 x 25 x 14 cm", "Inhoud": "2 x 1,7 liter", "Materiaal frame": "metaal", "Materiaal bakken": "roestvrij staal (RVS)", "Aantal bakken": "2" },
        image: "/assets/products/9300000318638430/img_1.jpg",
        images: [
          "/assets/products/9300000318638430/img_1.jpg",
          "/assets/products/9300000318638430/img_2.jpg",
          "/assets/products/9300000318638430/img_3.jpg",
          "/assets/products/9300000318638430/img_4.jpg",
          "/assets/products/9300000318638430/img_5.jpg",
          "/assets/products/9300000318638430/img_6.jpg",
          "/assets/products/9300000318638430/img_7.jpg",
          "/assets/products/9300000318638430/img_8.jpg",
        ],
      },
    ],
  },
  {
    slug: "voerbak-mangohout",
    name: "Voerbak Mangohout",
    category: "dog-feeding",
    description: "Geef jouw hond of kat een stijlvolle eetplek met deze luxe voerbak van mangohout en roestvrij staal. Deze voerbak combineert een natuurlijke houten uitstraling met praktisch dagelijks gebruik. De stevige mangohouten houder zorgt voor stabiliteit tijdens het eten en drinken, terwijl de uitneembare RVS bak eenvoudig schoon te maken is en geschikt is voor zowel voer als water. Verkrijgbaar in drie inhoudsmaten.",
    shortDescription: "Luxe voerbak van mangohout met roestvrijstalen inzet, in drie inhoudsmaten.",
    features: [
      "Luxe uitstraling: de combinatie van mangohout en RVS zorgt voor een moderne en warme uitstraling.",
      "Hygiënisch en praktisch: de roestvrijstalen bak is uitneembaar en eenvoudig schoon te maken.",
      "Stevig ontwerp: de houten houder helpt verschuiven tijdens gebruik te verminderen.",
      "Veelzijdig gebruik: geschikt voor droogvoer, natvoer en water.",
    ],
    variants: [
      {
        id: "9300000291844620",
        label: "S",
        price: 29.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000291844620",
        specs: { "Inhoud": "0,3 liter", "Aantal bakken": "1", "Materiaal houder": "mangohout", "Materiaal bak": "roestvrij staal (RVS)" },
        image: "/assets/products/9300000291844620/img_1.jpg",
        images: [
          "/assets/products/9300000291844620/img_1.jpg",
          "/assets/products/9300000291844620/img_2.jpg",
          "/assets/products/9300000291844620/img_3.jpg",
          "/assets/products/9300000291844620/img_4.jpg",
          "/assets/products/9300000291844620/img_5.jpg",
          "/assets/products/9300000291844620/img_6.jpg",
          "/assets/products/9300000291844620/img_7.jpg",
          "/assets/products/9300000291844620/img_8.jpg",
          "/assets/products/9300000291844620/img_9.jpg",
        ],
      },
      {
        id: "9300000291847351",
        label: "M",
        price: 34.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000291847351",
        specs: { "Inhoud": "0,8 liter", "Aantal bakken": "1", "Materiaal houder": "mangohout", "Materiaal bak": "roestvrij staal (RVS)" },
        image: "/assets/products/9300000291847351/img_1.jpg",
        images: [
          "/assets/products/9300000291847351/img_1.jpg",
          "/assets/products/9300000291847351/img_2.jpg",
          "/assets/products/9300000291847351/img_3.jpg",
          "/assets/products/9300000291847351/img_4.jpg",
          "/assets/products/9300000291847351/img_5.jpg",
          "/assets/products/9300000291847351/img_6.jpg",
          "/assets/products/9300000291847351/img_7.jpg",
          "/assets/products/9300000291847351/img_8.jpg",
          "/assets/products/9300000291847351/img_9.jpg",
        ],
      },
      {
        id: "9300000291848114",
        label: "L",
        price: 44.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000291848114",
        specs: { "Inhoud": "1,7 liter", "Aantal bakken": "1", "Materiaal houder": "mangohout", "Materiaal bak": "roestvrij staal (RVS)" },
        image: "/assets/products/9300000291848114/img_1.jpg",
        images: [
          "/assets/products/9300000291848114/img_1.jpg",
          "/assets/products/9300000291848114/img_2.jpg",
          "/assets/products/9300000291848114/img_3.jpg",
          "/assets/products/9300000291848114/img_4.jpg",
          "/assets/products/9300000291848114/img_5.jpg",
          "/assets/products/9300000291848114/img_6.jpg",
          "/assets/products/9300000291848114/img_7.jpg",
          "/assets/products/9300000291848114/img_8.jpg",
          "/assets/products/9300000291848114/img_9.jpg",
        ],
      },
    ],
  },
  {
    slug: "verhoogde-voerbak-bamboe-kat",
    // Uit het assortiment per 17 december 2026. Blijft hier staan en gaat niet weg: het product is
    // verkocht, en lib/orderEmailData.ts zoekt de regels van een oude
    // bestelling hierin op. Weghalen betekent een bestelbevestiging
    // zonder productnaam. De oude URL wijst door; zie next.config.ts.
    published: false,
    name: "Verhoogde Kattenvoerbak Bamboe",
    category: "cat-feeding",
    description: "Een handgemaakte voerbakstandaard van onbehandeld bamboe met twee uitneembare RVS bakjes. Het blad staat schuin naar voren: de voorkant is 10 cm hoog en de achterkant 12 cm, zodat de bakjes naar je kat toe kantelen. Verhoogd, dus je kat hoeft minder diep te bukken bij het eten. Het blad meet 34,5 bij 16 cm en de twee bakjes zijn 14 cm in doorsnee en 4 cm diep, goed voor 250 ml per bakje. Het bamboe is niet gelakt en de poten zijn met de hand vastgeschroefd. Er zitten een kruiskopsleutel en zelfklevende viltjes bij, zodat je de poten los kunt draaien en de vloer kunt beschermen tegen krassen.",
    shortDescription: "Handgemaakte bamboe voerbakstandaard die schuin naar voren staat, met twee uitneembare RVS bakjes van 250 ml. Voor katten.",
    features: [
      "Schuin naar voren: de voorkant is 2 cm lager dan de achterkant, zodat de bakjes naar je kat toe kantelen.",
      "Twee uitneembare RVS bakjes van 14 cm doorsnee en 4 cm diep, elk goed voor 250 ml.",
      "Handgemaakt van bamboe dat niet gelakt is.",
      "Poten met de hand vastgeschroefd, met kruiskopsleutel om ze los te draaien.",
      "Zelfklevende viltjes meegeleverd, tegen krassen op de vloer.",
      "Compact blad van 34,5 bij 16 cm, voor katten.",
    ],
    badge: 'new',
    included: [
      "1x voerbakstandaard van bamboe met twee RVS bakjes.",
      "1x kruiskopsleutel om de poten los te draaien.",
      "Zelfklevende viltjes voor onder de poten.",
    ],
    variants: [
      {
        id: "verhoogde-voerbak-bamboe-kat",
        ean: "6156813355357",
        label: "34,5 x 16 cm",
        price: 44.99,
        specs: {"Afmetingen blad": "34,5 x 16 cm", "Hoogte": "10 cm voor, 12 cm achter", "Materiaal standaard": "bamboe, niet gelakt", "Materiaal bakjes": "roestvrij staal (RVS)", "Aantal bakjes": "2", "Doorsnee bakjes": "14 cm", "Diepte bakjes": "4 cm", "Inhoud per bakje": "250 ml", "Bakjes uitneembaar": "ja", "Handgemaakt": "ja", "Geschikt voor": "katten"},
        image: "/assets/products/verhoogde-voerbak-bamboe-kat/img_1.jpg",
        images: [
          "/assets/products/verhoogde-voerbak-bamboe-kat/img_1.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-kat/img_2.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-kat/img_3.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-kat/img_4.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-kat/img_5.jpg",
          "/assets/products/verhoogde-voerbak-bamboe-kat/img_6.jpg",
        ],
        imageAlts: [
          "Kat eet uit de bamboe voerbakstandaard met twee RVS bakjes",
          "De afmetingen: blad van 34,5 bij 16 cm, bakjes van 14 cm doorsnee en 250 ml per bakje",
          "De standaard staat schuin naar voren: 10 cm hoog aan de voorkant, 12 cm aan de achterkant",
          "Kat eet uit de standaard in de keuken",
          "Details: de poten zijn aan de onderkant vastgeschroefd, de RVS bakjes zijn uitneembaar en er zitten viltjes tegen krassen onder",
          "Wat er in de verpakking zit: de standaard met twee RVS bakjes, een kruiskopsleutel en zelfklevende viltjes",
        ],
      },
    ],
  },
  {
    slug: "dubbele-kattenvoerbak-metaal",
    name: "Dubbele Kattenvoerbak Metaal",
    category: "cat-feeding",
    description: "Geef jouw kat een comfortabele en stijlvolle eetplek met deze dubbele kattenvoerbak van metaal en roestvrij staal. Deze praktische voer- en drinkbak bestaat uit een stevig metalen frame met twee uitneembare RVS bakken, ideaal voor het combineren van voer en water of twee verschillende soorten voeding. Dankzij het compacte formaat is deze voerbak geschikt voor katten en kittens. De roestvrijstalen bakken zijn hygiënisch, roestvrij en eenvoudig schoon te maken.",
    shortDescription: "Dubbele kattenvoerbak met metalen frame en uitneembare RVS bakken.",
    features: [
      "Dubbele voer- en drinkbak: ideaal voor voer en water in één praktische oplossing.",
      "Stevig metalen frame: duurzaam ontwerp voor dagelijks gebruik.",
      "Uitneembare RVS bakken: hygiënisch, roestvrij en eenvoudig schoon te maken.",
      "Compact formaat: perfect voor katten en kittens.",
    ],
    variants: [
      {
        id: "9300000318643928",
        label: "29 x 15 x 8 cm",
        price: 34.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318643928",
        specs: { "Afmetingen": "29 x 15 x 8 cm", "Inhoud": "2 x 0,3 liter", "Materiaal frame": "metaal", "Materiaal bakken": "roestvrij staal (RVS)", "Aantal bakken": "2" },
        image: "/assets/products/9300000318643928/img_1.jpg",
        images: [
          "/assets/products/9300000318643928/img_1.jpg",
          "/assets/products/9300000318643928/img_2.jpg",
          "/assets/products/9300000318643928/img_3.jpg",
          "/assets/products/9300000318643928/img_4.jpg",
          "/assets/products/9300000318643928/img_5.jpg",
          "/assets/products/9300000318643928/img_6.jpg",
          "/assets/products/9300000318643928/img_7.jpg",
        ],
      },
    ],
  },
  {
    slug: "kattenvoerbak-mangohout-kattenoren",
    name: "Kattenvoerbak Mangohout Kattenoren",
    category: "cat-feeding",
    description: "Geef jouw kat een stijlvolle en praktische eetplek met deze luxe dubbele kattenvoerbak van mangohout. Deze voer- en drinkbak combineert een natuurlijke houten uitstraling met twee uitneembare roestvrijstalen bakken van elk 300 ml. Dankzij de stevige mangohouten houder blijft de voerbak stabiel staan tijdens het eten en drinken. De subtiele uitgesneden kattenoren in het ontwerp geven deze voerbak een unieke uitstraling die past in moderne interieurs.",
    shortDescription: "Dubbele kattenvoerbak van mangohout met kattenoren-motief, 2 x 300 ml.",
    features: [
      "Dubbele voer- en drinkbak: ideaal voor voer en water of verschillende soorten voeding.",
      "Luxe mangohout: stevig natuurlijk hout met een warme en stijlvolle uitstraling.",
      "Hygiënische RVS bakken: uitneembaar, roestvrij en eenvoudig schoon te maken.",
      "Uniek kattenontwerp: voorzien van subtiele uitgesneden kattenoren.",
    ],
    variants: [
      {
        id: "9300000318542325",
        label: "2 x 300 ml",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318542325",
        specs: { "Inhoud per bak": "300 ml", "Totale inhoud": "600 ml", "Materiaal houder": "mangohout", "Materiaal bakken": "roestvrij staal (RVS)" },
        image: "/assets/products/9300000318542325/img_1.jpg",
        images: [
          "/assets/products/9300000318542325/img_1.jpg",
          "/assets/products/9300000318542325/img_2.jpg",
          "/assets/products/9300000318542325/img_3.jpg",
          "/assets/products/9300000318542325/img_4.jpg",
          "/assets/products/9300000318542325/img_5.jpg",
          "/assets/products/9300000318542325/img_6.jpg",
          "/assets/products/9300000318542325/img_7.jpg",
        ],
      },
    ],
  },
  {
    slug: "kattenvoerbak-mangohout-dinerset",
    name: "Kattenvoerbak Mangohout Dinerset",
    category: "cat-feeding",
    description: "Geef jouw kat een stijlvolle en praktische eetplek met deze luxe dubbele kattenvoerbak van mangohout. Deze dinerset combineert een natuurlijke houten uitstraling met twee uitneembare roestvrijstalen bakken van elk 300 ml. De stevige mangohouten houder zorgt voor stabiliteit tijdens het eten en drinken, terwijl de RVS bakken eenvoudig uitneembaar en schoon te maken zijn. Dankzij het moderne design past deze voerbak in vrijwel ieder interieur.",
    shortDescription: "Dubbele kattenvoerbak van mangohout als houten dinerset, 2 x 300 ml.",
    features: [
      "Luxe uitstraling dankzij echt mangohout.",
      "Inclusief twee uitneembare RVS bakken van elk 300 ml.",
      "Geschikt voor voer én water.",
      "Stevig en stabiel ontwerp, eenvoudig schoon te maken.",
    ],
    variants: [
      {
        id: "9300000318515889",
        label: "2 x 300 ml",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318515889",
        specs: { "Inhoud per bak": "300 ml", "Totale inhoud": "600 ml", "Materiaal houder": "mangohout", "Materiaal bakken": "roestvrij staal (RVS)" },
        image: "/assets/products/9300000318515889/img_1.jpg",
        images: [
          "/assets/products/9300000318515889/img_1.jpg",
          "/assets/products/9300000318515889/img_2.jpg",
          "/assets/products/9300000318515889/img_3.jpg",
          "/assets/products/9300000318515889/img_4.jpg",
          "/assets/products/9300000318515889/img_5.jpg",
          "/assets/products/9300000318515889/img_6.jpg",
          "/assets/products/9300000318515889/img_7.jpg",
          "/assets/products/9300000318515889/img_8.jpg",
          "/assets/products/9300000318515889/img_9.jpg",
        ],
      },
    ],
  },
  {
    slug: "hondenmand-sambo",
    name: "Hondenmand Sambo",
    category: "dog-beds",
    description: "Geef jouw hond een heerlijke plek om te rusten met deze comfortabele hondenmand. Deze zachte hondenbank combineert comfort, ondersteuning en een stijlvolle uitstraling. Dankzij de opstaande randen kan jouw hond zich veilig en geborgen voelen tijdens het slapen of ontspannen. De zachte bekleding biedt extra comfort en maakt de mand geschikt voor dagelijks gebruik. Door het compacte formaat is deze hondenbank geschikt voor kleine hondenrassen en pups. Verkrijgbaar in vier kleuren.",
    shortDescription: "Zachte hondenbank met opstaande rand, 65 x 42 cm, in vier kleuren.",
    features: [
      "Zacht en comfortabel: ideaal voor slapen, rusten en ontspannen.",
      "Opstaande randen: bieden ondersteuning voor hoofd en nek.",
      "Geborgen gevoel: helpt honden zich veilig en comfortabel te voelen.",
      "Compact formaat: geschikt voor kleine honden en pups.",
      "Stijlvol design: past mooi in woonkamer, slaapkamer of keuken.",
    ],
    badge: 'bestseller',
    variants: [
      {
        id: "9300000318772256",
        label: "Grijs",
        price: 99.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318772256",
        specs: { "Afmetingen": "65 x 42 cm", "Kleur": "grijs", "Materiaal": "zachte stof", "Vorm": "rechthoekig", "Gebruik": "binnen" },
        image: "/assets/products/9300000318772256/img_1.jpg",
        images: [
          "/assets/products/9300000318772256/img_1.jpg",
          "/assets/products/9300000318772256/img_2.jpg",
          "/assets/products/9300000318772256/img_3.jpg",
          "/assets/products/9300000318772256/img_4.jpg",
        ],
      },
      {
        id: "9300000318798778",
        label: "Taupe",
        price: 99.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318798778",
        specs: { "Afmetingen": "65 x 42 cm", "Kleur": "taupe", "Materiaal": "zachte stof", "Vorm": "rechthoekig", "Gebruik": "binnen" },
        image: "/assets/products/9300000318798778/img_1.jpg",
        images: [
          "/assets/products/9300000318798778/img_1.jpg",
          "/assets/products/9300000318798778/img_2.jpg",
          "/assets/products/9300000318798778/img_3.jpg",
          "/assets/products/9300000318798778/img_4.jpg",
        ],
      },
      {
        id: "9300000318786059",
        label: "Mosgroen",
        price: 99.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318786059",
        specs: { "Afmetingen": "65 x 42 cm", "Kleur": "mosgroen", "Materiaal": "zachte stof", "Vorm": "rechthoekig", "Gebruik": "binnen" },
        image: "/assets/products/9300000318786059/img_1.jpg",
        images: [
          "/assets/products/9300000318786059/img_1.jpg",
          "/assets/products/9300000318786059/img_2.jpg",
          "/assets/products/9300000318786059/img_3.jpg",
          "/assets/products/9300000318786059/img_4.jpg",
        ],
      },
      {
        id: "9300000318667619",
        label: "Groen",
        price: 99.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318667619",
        specs: { "Afmetingen": "65 x 42 cm", "Kleur": "groen", "Materiaal": "zachte stof", "Vorm": "rechthoekig", "Gebruik": "binnen" },
        image: "/assets/products/9300000318667619/img_1.jpg",
        images: [
          "/assets/products/9300000318667619/img_1.jpg",
          "/assets/products/9300000318667619/img_2.jpg",
          "/assets/products/9300000318667619/img_3.jpg",
          "/assets/products/9300000318667619/img_4.jpg",
        ],
      },
    ],
  },
  {
    slug: "hondenmand-lounge",
    name: "Hondenmand Lounge",
    category: "dog-beds",
    description: "Geef jouw hond een ruime, comfortabele en stijlvolle rustplek met deze hondenlounge van circa 110 x 75 cm. Deze extra grote hondenmand is ontworpen voor ligcomfort en ondersteuning. Dankzij de zachte vulling en verhoogde randen kan jouw hond ontspannen, slapen en uitrusten. De loungevorm biedt voldoende ruimte om languit te liggen of op te krullen. De grijze stof zorgt voor een rustige uitstraling die past in ieder interieur.",
    shortDescription: "Ruime loungemand voor middelgrote en grote honden, circa 110 x 75 cm.",
    features: [
      "Extra ruim ligoppervlak: met circa 110 x 75 cm veel ruimte voor middelgrote en grote honden.",
      "Comfortabele ondersteuning: zachte vulling en verhoogde randen ondersteunen lichaam, nek en hoofd.",
      "Stijlvol design: de grijze uitstraling past in vrijwel elk interieur.",
      "Praktisch in gebruik: lichtgewicht ontwerp en eenvoudig schoon te houden.",
    ],
    variants: [
      {
        id: "9300000287813948",
        label: "110 x 75 cm",
        price: 49.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000287813948",
        specs: { "Afmetingen": "circa 110 x 75 cm", "Kleur": "grijs", "Materiaal": "zachte stof met vulling", "Vorm": "rechthoekig", "Gebruik": "binnen" },
        image: "/assets/products/9300000287813948/img_1.jpg",
        images: [
          "/assets/products/9300000287813948/img_1.jpg",
        ],
      },
    ],
  },
  {
    slug: "hondenmand-donut",
    name: "Hondenmand Donut",
    category: "dog-beds",
    description: "Geef jouw hond een warme, veilige en comfortabele slaapplek met deze zachte ronde hondenmand. Deze donut hondenmand is ontworpen voor comfort en ondersteuning. Dankzij de zachte opstaande rand voelt jouw hond zich veilig en geborgen tijdens het slapen en ontspannen. De dikke pluche bekleding zorgt voor extra warmte en comfort. De ronde vorm ondersteunt een natuurlijke slaaphouding en maakt deze mand geschikt voor honden die graag opkrullen tijdens het slapen. Verkrijgbaar in twee maten.",
    shortDescription: "Zachte pluche donutmand, wasbaar, in twee maten.",
    features: [
      "Ultiem comfort: zachte pluche stof en dikke vulling zorgen voor een comfortabele ligplek.",
      "Veilig en geborgen gevoel: de verhoogde randen geven ondersteuning aan hoofd en nek.",
      "Warm en knus: geschikt voor koudere dagen of honden die van een zachte slaapomgeving houden.",
      "Praktisch in gebruik: lichtgewicht ontwerp en eenvoudig schoon te houden.",
    ],
    variants: [
      {
        id: "9300000288696966",
        label: "M",
        price: 49.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000288696966",
        specs: { "Afmetingen": "circa 80 x 80 x 23 cm", "Kleur": "grijs", "Materiaal": "zachte pluche stof", "Vorm": "rond", "Gebruik": "binnen" },
        image: "/assets/products/9300000288696966/img_1.jpg",
        images: [
          "/assets/products/9300000288696966/img_1.jpg",
          "/assets/products/9300000288696966/img_2.jpg",
          "/assets/products/9300000288696966/img_3.jpg",
          "/assets/products/9300000288696966/img_4.jpg",
          "/assets/products/9300000288696966/img_5.jpg",
          "/assets/products/9300000288696966/img_6.jpg",
        ],
      },
      {
        id: "9300000288771332",
        label: "L",
        price: 64.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000288771332",
        specs: { "Afmetingen": "circa 90 x 90 x 23 cm", "Kleur": "beige", "Materiaal": "zachte pluche stof", "Vorm": "rond", "Gebruik": "binnen" },
        image: "/assets/products/9300000288771332/img_1.jpg",
        images: [
          "/assets/products/9300000288771332/img_1.jpg",
          "/assets/products/9300000288771332/img_2.jpg",
          "/assets/products/9300000288771332/img_3.jpg",
          "/assets/products/9300000288771332/img_4.jpg",
          "/assets/products/9300000288771332/img_5.jpg",
          "/assets/products/9300000288771332/img_6.jpg",
        ],
      },
    ],
  },
  {
    slug: "achterbankbeschermer-auto",
    name: "Achterbankbeschermer Auto",
    category: "dog-travel",
    description: "Neem jouw hond veilig en comfortabel mee op reis met deze achterbankbeschermer voor de auto. Deze stevige hondendeken beschermt de achterbank tegen haren, vuil, modder, vocht en krassen. Dankzij het formaat van 145 x 150 cm wordt vrijwel de volledige achterbank afgedekt. De autodeken is eenvoudig te bevestigen aan de hoofdsteunen en heeft openingen voor veiligheidsgordels, plus handige opbergvakken voor snacks, speelgoed en riemen. Deze set wordt geleverd met een drinkfles en een opvouwbare voer- en drinkbak voor onderweg.",
    shortDescription: "Waterafstotende achterbankbeschermer, 145 x 150 cm, inclusief drinkfles en opvouwbare bak.",
    features: [
      "Optimale bescherming: beschermt de achterbank tegen haren, vuil, modder, vocht en krassen.",
      "Groot formaat: met 145 x 150 cm wordt vrijwel de volledige achterbank afgedekt.",
      "Inclusief reisaccessoires: wordt geleverd met een drinkfles en opvouwbare voer- en drinkbak.",
      "Veilig onderweg: voorzien van openingen voor veiligheidsgordels.",
      "Praktische opbergvakken: handige vakken voor snacks, speelgoed en riemen.",
    ],
    variants: [
      {
        id: "9300000304598169",
        label: "145 x 150 cm",
        price: 34.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000304598169",
        specs: { "Afmetingen": "145 x 150 cm", "Kleur": "zwart", "Materiaal": "waterafstotend en krasbestendig", "Wasbaar": "ja" },
        image: "/assets/products/9300000304598169/img_1.jpg",
        images: [
          "/assets/products/9300000304598169/img_1.jpg",
          "/assets/products/9300000304598169/img_2.jpg",
          "/assets/products/9300000304598169/img_3.jpg",
          "/assets/products/9300000304598169/img_4.jpg",
          "/assets/products/9300000304598169/img_5.jpg",
          "/assets/products/9300000304598169/img_6.jpg",
          "/assets/products/9300000304598169/img_7.jpg",
          "/assets/products/9300000304598169/img_8.jpg",
          "/assets/products/9300000304598169/img_9.jpg",
          "/assets/products/9300000304598169/img_10.jpg",
        ],
      },
    ],
  },
  {
    slug: "opvouwbaar-hondenzwembad",
    name: "Opvouwbaar Hondenzwembad",
    category: "dog-outdoor",
    description: "Geef jouw hond verkoeling tijdens warme zomerdagen met dit opvouwbare hondenzwembad. Dit ronde hondenzwembad is voorzien van een antislipbodem en is eenvoudig op te zetten zonder pomp of ingewikkelde montage. Na gebruik vouw je het zwembad eenvoudig op, waardoor het weinig ruimte inneemt tijdens opslag. De antislipbodem helpt jouw hond veilig in en uit het bad te stappen. Verkrijgbaar in drie diameters.",
    shortDescription: "Opvouwbaar zwembad zonder pomp, met antislipbodem, in drie maten.",
    features: [
      "Verkoeling op warme dagen: ideaal voor afkoeling tijdens de zomer.",
      "Antislipbodem: extra grip voor veilig gebruik.",
      "Opvouwbaar ontwerp: snel op te zetten en compact op te bergen.",
      "Geen pomp nodig: direct klaar voor gebruik.",
    ],
    variants: [
      {
        id: "9300000318895992",
        label: "80 cm",
        price: 37.95,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318895992",
        specs: { "Diameter": "80 cm", "Vorm": "rond", "Kleur": "blauw", "Antislip bodem": "ja", "Opvouwbaar": "ja" },
        image: "/assets/products/9300000318895992/img_1.jpg",
        images: [
          "/assets/products/9300000318895992/img_1.jpg",
          "/assets/products/9300000318895992/img_2.jpg",
          "/assets/products/9300000318895992/img_3.jpg",
          "/assets/products/9300000318895992/img_4.jpg",
          "/assets/products/9300000318895992/img_5.jpg",
          "/assets/products/9300000318895992/img_6.jpg",
          "/assets/products/9300000318895992/img_7.jpg",
        ],
      },
      {
        id: "9300000318956812",
        label: "120 cm",
        price: 39.95,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318956812",
        specs: { "Diameter": "120 cm", "Vorm": "rond", "Kleur": "blauw", "Antislip bodem": "ja", "Opvouwbaar": "ja" },
        image: "/assets/products/9300000318956812/img_1.jpg",
        images: [
          "/assets/products/9300000318956812/img_1.jpg",
          "/assets/products/9300000318956812/img_2.jpg",
          "/assets/products/9300000318956812/img_3.jpg",
          "/assets/products/9300000318956812/img_4.jpg",
          "/assets/products/9300000318956812/img_5.jpg",
          "/assets/products/9300000318956812/img_6.jpg",
        ],
      },
      {
        id: "9300000318962700",
        label: "160 cm",
        price: 59.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000318962700",
        specs: { "Diameter": "160 cm", "Vorm": "rond", "Kleur": "blauw", "Materiaal": "stevig PVC", "Antislip bodem": "ja", "Opvouwbaar": "ja" },
        image: "/assets/products/9300000318962700/img_1.jpg",
        images: [
          "/assets/products/9300000318962700/img_1.jpg",
          "/assets/products/9300000318962700/img_2.jpg",
          "/assets/products/9300000318962700/img_3.jpg",
          "/assets/products/9300000318962700/img_4.jpg",
          "/assets/products/9300000318962700/img_5.jpg",
          "/assets/products/9300000318962700/img_6.jpg",
        ],
      },
    ],
  },
  {
    slug: "koelmat-hond",
    name: "Zelfkoelende Koelmat voor Honden",
    category: "dog-outdoor",
    description: "Geef jouw hond verkoeling tijdens warme zomerdagen met deze zelfkoelende koelmat. De koelmat activeert automatisch zodra jouw hond erop gaat liggen en biedt een koele ligplek zonder water, elektriciteit of een vriezer. Geschikt voor thuis, in de bench, onderweg of tijdens vakanties. Dankzij het waterafstotende oppervlak is de mat eenvoudig schoon te maken en geschikt voor dagelijks gebruik. Verkrijgbaar in twee formaten.",
    shortDescription: "Zelfkoelende koelmat voor honden, in twee formaten. Geen water of stroom nodig.",
    features: [
      "Automatisch verkoelend: geen water, stroom of vriezer nodig.",
      "Comfortabel tijdens warme dagen: helpt jouw hond af te koelen.",
      "Waterafstotend oppervlak: eenvoudig schoon te maken.",
      "Lichtgewicht en opvouwbaar: gemakkelijk mee te nemen.",
    ],
    variants: [
      {
        id: "9300000327606365",
        label: "30 x 40 cm",
        price: 29.95,
        bolUrl: "https://www.bol.com/nl/p/-/9300000327606365",
        specs: { "Afmetingen": "30 x 40 cm", "Kleur": "blauw", "Zelfkoelend": "ja", "Waterafstotend": "ja", "Opvouwbaar": "ja" },
        image: "/assets/products/9300000327606365/img_1.jpg",
        images: [
          "/assets/products/9300000327606365/img_1.jpg",
          "/assets/products/9300000327606365/img_2.jpg",
          "/assets/products/9300000327606365/img_3.jpg",
          "/assets/products/9300000327606365/img_4.jpg",
          "/assets/products/9300000327606365/img_5.jpg",
          "/assets/products/9300000327606365/img_6.jpg",
          "/assets/products/9300000327606365/img_7.jpg",
          "/assets/products/9300000327606365/img_8.jpg",
          "/assets/products/9300000327606365/img_9.jpg",
        ],
        video: "/assets/products/9300000327606365/video.mp4",
      },
      {
        id: "9300000327599671",
        label: "65 x 50 cm",
        price: 34.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000327599671",
        specs: { "Afmetingen": "65 x 50 cm", "Kleur": "blauw", "Zelfkoelend": "ja", "Waterafstotend": "ja", "Opvouwbaar": "ja" },
        image: "/assets/products/9300000327599671/img_1.jpg",
        images: [
          "/assets/products/9300000327599671/img_1.jpg",
          "/assets/products/9300000327599671/img_2.jpg",
          "/assets/products/9300000327599671/img_3.jpg",
          "/assets/products/9300000327599671/img_4.jpg",
          "/assets/products/9300000327599671/img_5.jpg",
          "/assets/products/9300000327599671/img_6.jpg",
          "/assets/products/9300000327599671/img_7.jpg",
        ],
      },
    ],
  },
  {
    slug: "koelmat-kat",
    name: "Zelfkoelende Koelmat voor Katten",
    category: "cat-outdoor",
    description: "Geef jouw kat een verkoelende ligplek tijdens warme zomerdagen met deze zelfkoelende koelmat. De koelmat activeert automatisch zodra jouw kat erop gaat liggen en zorgt voor een verkoelend effect zonder water, elektriciteit of een vriezer. Geschikt voor warme dagen in huis, op vakantie of onderweg. De compacte afmeting maakt deze koelmat geschikt voor katten, kittens en andere kleine huisdieren.",
    shortDescription: "Zelfkoelende koelmat voor katten, 30 x 40 cm. Geen water of stroom nodig.",
    features: [
      "Automatisch verkoelend: geen water, stroom of vriezer nodig.",
      "Comfortabel tijdens warme dagen: helpt jouw kat aangenaam koel te blijven.",
      "Waterafstotend oppervlak: eenvoudig schoon te maken.",
      "Lichtgewicht en opvouwbaar: makkelijk mee te nemen en op te bergen.",
    ],
    variants: [
      {
        id: "9300000327644587",
        label: "30 x 40 cm",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000327644587",
        specs: { "Afmetingen": "30 x 40 cm", "Kleur": "blauw", "Zelfkoelend": "ja", "Waterafstotend": "ja", "Opvouwbaar": "ja" },
        image: "/assets/products/9300000327644587/img_1.jpg",
        images: [
          "/assets/products/9300000327644587/img_1.jpg",
          "/assets/products/9300000327644587/img_2.jpg",
          "/assets/products/9300000327644587/img_3.jpg",
          "/assets/products/9300000327644587/img_4.jpg",
          "/assets/products/9300000327644587/img_5.jpg",
          "/assets/products/9300000327644587/img_6.jpg",
          "/assets/products/9300000327644587/img_7.jpg",
          "/assets/products/9300000327644587/img_8.jpg",
          "/assets/products/9300000327644587/img_9.jpg",
        ],
        video: "/assets/products/9300000327644587/video.mp4",
      },
    ],
  },
  {
    slug: "hondenjas",
    name: "Groene hondenjas",
    category: "dog-clothing",
    description: "Bescherm je hond tijdens koude, regenachtige en winderige wandelingen met deze warme hondenjas. De jas is ideaal als winterjas en helpt je hond te beschermen tegen regen, wind en kou. De zachte fleecevoering aan de binnenzijde zorgt voor extra warmte en comfort, terwijl de buitenzijde bescherming biedt tegen weersinvloeden. Op de rug bevindt zich een reflecterende strook: wanneer daar in het donker licht op valt, wordt je hond beter zichtbaar tijdens avond- en ochtendwandelingen. De praktische ritssluiting op de rug maakt aan- en uittrekken eenvoudig. Verkrijgbaar in zes jaslengtes van 25 tot 50 cm, van kleine tot middelgrote honden. Het ras is slechts een voorbeeld: meet altijd eerst de ruglengte van je hond, van de basis van de nek tot het begin van de staart, en kies daarop de maat.",
    shortDescription: "Waterdichte, windbestendige winterjas met fleecevoering en reflecterende strook, in zes maten.",
    features: [
      "Waterdicht en windbestendig: beschermt tegen regen, wind en kou.",
      "Zachte en warme fleecevoering: voor extra comfort tijdens koude dagen.",
      "Reflecterende strook op de rug: voor betere zichtbaarheid in het donker wanneer er licht op valt.",
      "Praktische ritssluiting op de rug: eenvoudig aan- en uittrekken.",
      "Zes jaslengtes van 25 tot 50 cm: meet de ruglengte van je hond voor de juiste maat.",
    ],
    badge: 'bestseller',
    variants: [
      {
        id: "9300000386568309",
        label: "XXS",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000386568309",
        specs: { "Jaslengte": "25 cm", "Past bij ruglengte": "23 tot 27 cm", "Rasvoorbeeld": "kleine honden, zoals een Chihuahua", "Materiaal voering": "fleece", "Sluiting": "rits op de rug", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000386568309/img_1.jpg",
        images: [
          "/assets/products/9300000386568309/img_1.jpg",
          "/assets/products/9300000386568309/img_2.jpg",
          "/assets/products/9300000386568309/img_3.jpg",
          "/assets/products/9300000386568309/img_4.jpg",
          "/assets/products/9300000386568309/img_5.jpg",
          "/assets/products/9300000386568309/img_6.jpg",
          "/assets/products/9300000386568309/img_7.jpg",
          "/assets/products/9300000386568309/img_8.jpg",
          "/assets/products/9300000386568309/img_9.jpg",
        ],
      },
      {
        id: "9300000386575011",
        label: "XS",
        price: 40.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000386575011",
        specs: { "Jaslengte": "30 cm", "Past bij ruglengte": "28 tot 32 cm", "Rasvoorbeeld": "kleine honden, zoals een Maltezer", "Materiaal voering": "fleece", "Sluiting": "rits op de rug", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000386575011/img_1.jpg",
        images: [
          "/assets/products/9300000386575011/img_1.jpg",
          "/assets/products/9300000386575011/img_2.jpg",
          "/assets/products/9300000386575011/img_3.jpg",
          "/assets/products/9300000386575011/img_4.jpg",
          "/assets/products/9300000386575011/img_5.jpg",
          "/assets/products/9300000386575011/img_6.jpg",
          "/assets/products/9300000386575011/img_7.jpg",
          "/assets/products/9300000386575011/img_8.jpg",
          "/assets/products/9300000386575011/img_9.jpg",
          "/assets/products/9300000386575011/img_10.jpg",
        ],
      },
      {
        id: "9300000386598590",
        label: "S",
        price: 41.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000386598590",
        specs: { "Jaslengte": "35 cm", "Past bij ruglengte": "33 tot 37 cm", "Rasvoorbeeld": "kleine honden, zoals een Jack Russell", "Materiaal voering": "fleece", "Sluiting": "rits op de rug", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000386598590/img_1.jpg",
        images: [
          "/assets/products/9300000386598590/img_1.jpg",
          "/assets/products/9300000386598590/img_2.jpg",
          "/assets/products/9300000386598590/img_3.jpg",
          "/assets/products/9300000386598590/img_4.jpg",
          "/assets/products/9300000386598590/img_5.jpg",
          "/assets/products/9300000386598590/img_6.jpg",
          "/assets/products/9300000386598590/img_7.jpg",
          "/assets/products/9300000386598590/img_8.jpg",
          "/assets/products/9300000386598590/img_9.jpg",
          "/assets/products/9300000386598590/img_10.jpg",
          "/assets/products/9300000386598590/img_11.jpg",
        ],
      },
      {
        id: "9300000386606250",
        label: "M",
        price: 42.99,
        // Was uitverkocht van 25 tot 26 november 2026 en ligt er weer.
        bolUrl: "https://www.bol.com/nl/p/-/9300000386606250",
        specs: { "Jaslengte": "40 cm", "Past bij ruglengte": "38 tot 42 cm", "Rasvoorbeeld": "kleine honden, zoals een Dwergschnauzer", "Materiaal voering": "fleece", "Sluiting": "rits op de rug", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000386606250/img_1.jpg",
        images: [
          "/assets/products/9300000386606250/img_1.jpg",
          "/assets/products/9300000386606250/img_2.jpg",
          "/assets/products/9300000386606250/img_3.jpg",
          "/assets/products/9300000386606250/img_4.jpg",
          "/assets/products/9300000386606250/img_5.jpg",
          "/assets/products/9300000386606250/img_6.jpg",
          "/assets/products/9300000386606250/img_7.jpg",
          "/assets/products/9300000386606250/img_8.jpg",
          "/assets/products/9300000386606250/img_9.jpg",
          "/assets/products/9300000386606250/img_10.jpg",
          "/assets/products/9300000386606250/img_11.jpg",
          "/assets/products/9300000386606250/img_12.jpg",
        ],
      },
      {
        id: "9300000386608115",
        label: "L",
        price: 43.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000386608115",
        specs: { "Jaslengte": "45 cm", "Past bij ruglengte": "43 tot 47 cm", "Rasvoorbeeld": "middelgrote honden, zoals een Beagle", "Materiaal voering": "fleece", "Sluiting": "rits op de rug", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000386608115/img_1.jpg",
        images: [
            "/assets/products/9300000386608115/img_1.jpg",
            "/assets/products/9300000386608115/img_2.jpg",
            "/assets/products/9300000386608115/img_3.jpg",
            "/assets/products/9300000386608115/img_4.jpg",
            "/assets/products/9300000386608115/img_5.jpg",
            "/assets/products/9300000386608115/img_6.jpg",
            "/assets/products/9300000386608115/img_7.jpg",
            "/assets/products/9300000386608115/img_8.jpg",
          ],
      },
      {
        id: "9300000389282077",
        label: "XL",
        price: 44.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000389282077",
        specs: { "Jaslengte": "50 cm", "Past bij ruglengte": "48 tot 52 cm", "Rasvoorbeeld": "middelgrote honden, zoals een Border Collie", "Materiaal voering": "fleece", "Sluiting": "rits op de rug", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000389282077/img_1.jpg",
        images: [
            "/assets/products/9300000389282077/img_1.jpg",
            "/assets/products/9300000389282077/img_2.jpg",
            "/assets/products/9300000389282077/img_3.jpg",
            "/assets/products/9300000389282077/img_4.jpg",
            "/assets/products/9300000389282077/img_5.jpg",
            "/assets/products/9300000389282077/img_6.jpg",
            "/assets/products/9300000389282077/img_7.jpg",
            "/assets/products/9300000389282077/img_8.jpg",
            "/assets/products/9300000389282077/img_9.jpg",
            "/assets/products/9300000389282077/img_10.jpg",
            "/assets/products/9300000389282077/img_11.jpg",
            "/assets/products/9300000389282077/img_12.jpg",
            "/assets/products/9300000389282077/img_13.jpg",
          ],
      },
    ],
  },
  {
    slug: "hondenjas-fluo-geelgroen",
    name: "Hondenjas Fluo Geelgroen",
    category: "dog-clothing",
    description: "Geef je hond extra warmte en zorg tegelijk voor betere zichtbaarheid met deze fluo geelgroene hondenjas. De opvallende fluorescerende kleur valt overdag al op, en de reflecterende banden rond borst en buik kaatsen het licht van koplampen, straatverlichting of een zaklamp terug. Daardoor is je hond beter te zien tijdens wandelingen in de schemering en op donkere ochtenden en avonden. De binnenzijde heeft een zachte fleecevoering, met een extra fleece flap in de nek. De buitenzijde is van 100% polyester, is waterdicht en beperkt de invloed van wind. Op de rug zit een opening voor de lijn, zodat je een tuigje onder de jas kunt laten zitten en de jas tijdens het uitlaten gewoon aan kan blijven. De jas sluit met verstelbaar klittenband bij borst en buik. Verkrijgbaar in zes jaslengtes van 25 tot 50 cm. Kies op ruglengte, gemeten van de basis van de nek tot de staartaanzet; het ras is slechts een voorbeeld.",
    shortDescription: "Waterdichte fluo geelgroene winterjas met reflecterende banden, fleecevoering en tuigopening, in zes maten.",
    features: [
      "Fluo geelgroen met reflecterende banden rond borst en buik: overdag opvallend, in het donker goed zichtbaar wanneer er licht op valt.",
      "Zachte fleecevoering met extra fleece flap in de nek: houdt je hond warm op koude dagen.",
      "Waterdicht en windbestendig: de buitenzijde van 100% polyester houdt regen en wind tegen.",
      "Opening op de rug voor een tuigje: bevestig de lijn zonder de jas uit te trekken.",
      "Verstelbaar klittenband bij borst en buik: eenvoudig aan- en uittrekken en aan te passen aan de bouw van je hond.",
      "Zes jaslengtes van 25 tot 50 cm: meet de ruglengte van je hond voor de juiste maat.",
    ],
    badge: 'new',
    variants: [
      {
        id: "9300000412821828",
        label: "XXS",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000412821828",
        specs: { "Jaslengte": "25 cm", "Past bij ruglengte": "23 tot 27 cm", "Rasvoorbeeld": "kleine honden, zoals een Chihuahua of Dwergpinscher", "Kleur": "fluo geelgroen", "Materiaal buitenzijde": "100% polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbaar klittenband bij borst en buik", "Tuigopening op de rug": "ja", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000412821828/img_1.jpg",
        images: [
          "/assets/products/9300000412821828/img_1.jpg",
          "/assets/products/9300000412821828/img_2.jpg",
          "/assets/products/9300000412821828/img_3.jpg",
          "/assets/products/9300000412821828/img_4.jpg",
          "/assets/products/9300000412821828/img_5.jpg",
          "/assets/products/9300000412821828/img_6.jpg",
          "/assets/products/9300000412821828/img_7.jpg",
          "/assets/products/9300000412821828/img_8.jpg",
          "/assets/products/9300000412821828/img_9.jpg",
        ],
      },
      {
        id: "9300000412826633",
        label: "XS",
        price: 40.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000412826633",
        specs: { "Jaslengte": "30 cm", "Past bij ruglengte": "28 tot 32 cm", "Rasvoorbeeld": "kleine honden, zoals een Maltezer of Yorkshire Terriër", "Kleur": "fluo geelgroen", "Materiaal buitenzijde": "100% polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbaar klittenband bij borst en buik", "Tuigopening op de rug": "ja", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000412826633/img_1.jpg",
        images: [
          "/assets/products/9300000412826633/img_1.jpg",
          "/assets/products/9300000412826633/img_2.jpg",
          "/assets/products/9300000412826633/img_3.jpg",
          "/assets/products/9300000412826633/img_4.jpg",
          "/assets/products/9300000412826633/img_5.jpg",
          "/assets/products/9300000412826633/img_6.jpg",
          "/assets/products/9300000412826633/img_7.jpg",
          "/assets/products/9300000412826633/img_8.jpg",
          "/assets/products/9300000412826633/img_9.jpg",
        ],
      },
      {
        id: "9300000412827663",
        label: "S",
        price: 41.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000412827663",
        specs: { "Jaslengte": "35 cm", "Past bij ruglengte": "33 tot 37 cm", "Rasvoorbeeld": "middelgrote honden, zoals een Jack Russell of Shih Tzu", "Kleur": "fluo geelgroen", "Materiaal buitenzijde": "100% polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbaar klittenband bij borst en buik", "Tuigopening op de rug": "ja", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000412827663/img_1.jpg",
        images: [
          "/assets/products/9300000412827663/img_1.jpg",
          "/assets/products/9300000412827663/img_2.jpg",
          "/assets/products/9300000412827663/img_3.jpg",
          "/assets/products/9300000412827663/img_4.jpg",
          "/assets/products/9300000412827663/img_5.jpg",
          "/assets/products/9300000412827663/img_6.jpg",
          "/assets/products/9300000412827663/img_7.jpg",
          "/assets/products/9300000412827663/img_8.jpg",
          "/assets/products/9300000412827663/img_9.jpg",
        ],
      },
      {
        id: "9300000412828922",
        label: "M",
        price: 42.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000412828922",
        specs: { "Jaslengte": "40 cm", "Past bij ruglengte": "38 tot 42 cm", "Rasvoorbeeld": "middelgrote honden, zoals een Dwergschnauzer of Cavalier King Charles", "Kleur": "fluo geelgroen", "Materiaal buitenzijde": "100% polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbaar klittenband bij borst en buik", "Tuigopening op de rug": "ja", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000412828922/img_1.jpg",
        images: [
          "/assets/products/9300000412828922/img_1.jpg",
          "/assets/products/9300000412828922/img_2.jpg",
          "/assets/products/9300000412828922/img_3.jpg",
          "/assets/products/9300000412828922/img_4.jpg",
          "/assets/products/9300000412828922/img_5.jpg",
          "/assets/products/9300000412828922/img_6.jpg",
          "/assets/products/9300000412828922/img_7.jpg",
          "/assets/products/9300000412828922/img_8.jpg",
          "/assets/products/9300000412828922/img_9.jpg",
        ],
      },
      {
        id: "9300000412830723",
        label: "L",
        price: 43.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000412830723",
        specs: { "Jaslengte": "45 cm", "Past bij ruglengte": "43 tot 47 cm", "Rasvoorbeeld": "middelgrote honden, zoals een Beagle of Cocker Spaniel", "Kleur": "fluo geelgroen", "Materiaal buitenzijde": "100% polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbaar klittenband bij borst en buik", "Tuigopening op de rug": "ja", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000412830723/img_1.jpg",
        images: [
          "/assets/products/9300000412830723/img_1.jpg",
          "/assets/products/9300000412830723/img_2.jpg",
          "/assets/products/9300000412830723/img_3.jpg",
          "/assets/products/9300000412830723/img_4.jpg",
          "/assets/products/9300000412830723/img_5.jpg",
          "/assets/products/9300000412830723/img_6.jpg",
          "/assets/products/9300000412830723/img_7.jpg",
          "/assets/products/9300000412830723/img_8.jpg",
          "/assets/products/9300000412830723/img_9.jpg",
        ],
      },
      {
        id: "9300000412833243",
        label: "XL",
        price: 44.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000412833243",
        specs: { "Jaslengte": "50 cm", "Past bij ruglengte": "48 tot 52 cm", "Rasvoorbeeld": "middelgrote honden, zoals een Border Collie", "Kleur": "fluo geelgroen", "Materiaal buitenzijde": "100% polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbaar klittenband bij borst en buik", "Tuigopening op de rug": "ja", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000412833243/img_1.jpg",
        images: [
          "/assets/products/9300000412833243/img_1.jpg",
          "/assets/products/9300000412833243/img_2.jpg",
          "/assets/products/9300000412833243/img_3.jpg",
          "/assets/products/9300000412833243/img_4.jpg",
          "/assets/products/9300000412833243/img_5.jpg",
          "/assets/products/9300000412833243/img_6.jpg",
          "/assets/products/9300000412833243/img_7.jpg",
          "/assets/products/9300000412833243/img_8.jpg",
          "/assets/products/9300000412833243/img_9.jpg",
        ],
      },
    ],
  },
  /**
   * De driedelige set is sinds november 2026 de enige haarverwijderaar
   * in het assortiment; de losse verwijderaar van 19,95 is eruit. Alle
   * maten en aantallen hier komen van de infografieken in de foto's.
   */
  {
    slug: "dierenharen-verwijderaar-set",
    // Uit het assortiment per 17 december 2026. Blijft hier staan en gaat niet weg: het product is
    // verkocht, en lib/orderEmailData.ts zoekt de regels van een oude
    // bestelling hierin op. Weghalen betekent een bestelbevestiging
    // zonder productnaam. De oude URL wijst door; zie next.config.ts.
    published: false,
    name: "Dierenharen Verwijderaar Set 3-delig",
    category: "pet-care",
    description: "Drie stuks tegen losse haren: in de vacht, op de bank en op je kleding. De borstelhandschoen van 14,5 bij 23 cm heeft aan de voorkant 259 zachte siliconen noppen waar de losse haren tussen blijven hangen terwijl je je hond of kat aait; de achterkant is van ademend mesh met een elastische polsband. De haarverwijderaar van 12,4 bij 14,7 cm heeft fijne noppen aan de voorkant en drie getande strips aan de achterkant, en trek je over tapijt, bank en kleding, waarna de haren zich voor de kop verzamelen. De textielhandschoen van 16,5 bij 21 cm schuif je over je hand; de grijze stof aan de achterkant vangt de haren van de bank, kleding, de mand en de autostoel. Alle drie zijn ze herbruikbaar, en de borstelhandschoen kan in de machine of met de hand gewassen worden.",
    shortDescription: "Drie stuks tegen losse haren: een borstelhandschoen voor de vacht, een haarverwijderaar voor tapijt en bank, en een textielhandschoen voor kleding en autostoel.",
    features: [
      "Borstelhandschoen van 14,5 x 23 cm met 259 zachte siliconen noppen: aaien is borstelen.",
      "Haarverwijderaar van 12,4 x 14,7 cm met fijne noppen en drie getande strips, voor tapijt, bank en kleding.",
      "Textielhandschoen van 16,5 x 21 cm: de grijze stof vangt haren van bank, kleding, mand en autostoel.",
      "Alle drie herbruikbaar, geen navullingen nodig.",
      "De borstelhandschoen is machine- en handwasbaar.",
      "Let op: de haarverwijderaar en de textielhandschoen zijn voor oppervlakken, niet om rechtstreeks over de vacht van je huisdier te gebruiken.",
    ],
    badge: 'new',
    sections: [
      {
        title: "Welke hand?",
        body: "Er zit één borstelhandschoen in de set. Of dat de linker- of de rechterhandschoen is, wisselt per set en kun je bij het bestellen niet kiezen.",
      },
    ],
    included: [
      "1x borstelhandschoen, links of rechts.",
      "1x haarverwijderaar.",
      "1x textielhandschoen.",
    ],
    variants: [
      {
        id: "dierenharen-verwijderaar-set",
        ean: "6156813272272",
        label: "3-delige set",
        price: 29.99,
        specs: {"Aantal delen": "3", "Borstelhandschoen": "14,5 x 23 cm, 259 siliconen noppen", "Haarverwijderaar": "12,4 x 14,7 cm, fijne noppen en drie getande strips", "Textielhandschoen": "16,5 x 21 cm", "Herbruikbaar": "ja", "Wassen": "borstelhandschoen machine- en handwasbaar", "Geschikt voor": "honden- en kattenharen"},
        image: "/assets/products/dierenharen-verwijderaar-set/img_1.jpg",
        images: [
          "/assets/products/dierenharen-verwijderaar-set/img_1.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_2.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_3.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_4.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_5.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_6.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_7.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_8.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_9.jpg",
          "/assets/products/dierenharen-verwijderaar-set/img_10.jpg",
        ],
        imageAlts: [
          "De drie delen van de set voor een liggende golden retriever: borstelhandschoen, haarverwijderaar en textielhandschoen",
          "Wat er in de set zit: een borstelhandschoen voor de vacht, een haarverwijderaar voor tapijt en bank, en een textielhandschoen voor bank, kleding en autostoel",
          "De drie delen van de set naast elkaar op een witte achtergrond",
          "De borstelhandschoen van voren en van achteren, met de maten 14,5 bij 23 cm",
          "Losse hondenharen blijven tussen de siliconen noppen van de borstelhandschoen hangen",
          "Details van de borstelhandschoen: de siliconen noppen, de elastische polsband, wassen onder de kraan en gebruik bij een kat",
          "De haarverwijderaar van voren en van achteren, met de maten 12,4 bij 14,7 cm",
          "De haarverwijderaar wordt over een stoffen bank getrokken en verzamelt de losse haren voor de kop",
          "De textielhandschoen van voren en van achteren, met de maten 16,5 bij 21 cm",
          "Zo werkt de textielhandschoen: hand erin, over de stof vegen, de haren blijven hangen",
        ],
      },
    ],
  },
  {
    slug: "kattentunnel",
    // Uit het assortiment per 17 december 2026. Blijft hier staan en gaat niet weg: het product is
    // verkocht, en lib/orderEmailData.ts zoekt de regels van een oude
    // bestelling hierin op. Weghalen betekent een bestelbevestiging
    // zonder productnaam. De oude URL wijst door; zie next.config.ts.
    published: false,
    name: "Kattentunnel met Kussen",
    category: "cat-play",
    description: "Geef je kat een heerlijke plek om te spelen, verstoppen en ontspannen met deze grijze kattentunnel van 95 cm. De tunnel combineert een speelplek met een comfortabel kussen, waardoor je kat zowel actief bezig kan zijn als kan uitrusten. Met een lengte van 95 cm is de tunnel ruim genoeg om doorheen te kruipen en zich in te verstoppen. Het meegeleverde kussen maakt de tunnel daarnaast geschikt als rustplek. De grijze uitvoering past gemakkelijk in verschillende interieurstijlen.",
    shortDescription: "Grijze kattentunnel van 95 cm, inclusief kussen. Speelplek en rustplek in één.",
    features: [
      "Spelen en ontspannen: een plek om doorheen te kruipen, zich te verstoppen en te rusten.",
      "Inclusief kussen: de tunnel wordt geleverd met een kussen als extra rustplek.",
      "95 cm lang: voldoende ruimte om lekker doorheen te bewegen.",
      "Grijze uitvoering: past gemakkelijk in verschillende interieurstijlen.",
    ],
    variants: [
      {
        id: "9300000390727042",
        label: "95 cm, Grijs",
        price: 34.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000390727042",
        specs: { "Lengte": "95 cm", "Kleur": "grijs", "Inclusief kussen": "ja", "Geschikt voor": "katten" },
        image: "/assets/products/9300000390727042/img_1.jpg",
        images: [
          "/assets/products/9300000390727042/img_1.jpg",
          "/assets/products/9300000390727042/img_2.jpg",
          "/assets/products/9300000390727042/img_3.jpg",
          "/assets/products/9300000390727042/img_4.jpg",
          "/assets/products/9300000390727042/img_5.jpg",
          "/assets/products/9300000390727042/img_6.jpg",
          "/assets/products/9300000390727042/img_7.jpg",
        ],
      },
    ],
  },
  {
    slug: "kattenjas",
    name: "Kattenjas",
    category: "cat-clothing",
    description: "Geef je kat extra warmte en bescherming tijdens koude en natte dagen met deze kattenjas. De jas is geschikt voor katten die tijdens de koudere maanden wat extra bescherming kunnen gebruiken tijdens buitenmomenten. De jas heeft een zachte fleecevoering voor extra warmte en comfort, terwijl de buitenzijde helpt beschermen tegen regen en wind. Dankzij de reflecterende details valt je kat beter op wanneer je buiten bent bij weinig licht. Let op: de maat is de jaslengte, gemeten van de nek tot de staart. Meet je kat vanaf de nek, ongeveer ter hoogte van de halsband, tot aan de staartaanzet, en kies de maat op basis van die meting. Verkrijgbaar in maat S met een jaslengte van 25 cm en maat M met een jaslengte van 30 cm.",
    shortDescription: "Waterdichte, windbestendige kattenjas met fleecevoering, in maat S (25 cm) en M (30 cm).",
    features: [
      "Waterdicht en windbestendig: beschermt tegen regen en wind.",
      "Zachte fleecevoering: voor een comfortabele, warme laag.",
      "Reflecterende details: voor betere zichtbaarheid bij weinig licht.",
      "Geschikt voor herfst en winter, en voor katten die buiten komen.",
      "Twee maten: jaslengte 25 cm (S) en 30 cm (M).",
    ],
    variants: [
      {
        id: "9300000386611069",
        label: "S (25 cm)",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000386611069",
        specs: { "Jaslengte": "25 cm", "Materiaal voering": "fleece", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000386611069/img_1.jpg",
        images: [
          "/assets/products/9300000386611069/img_1.jpg",
          "/assets/products/9300000386611069/img_2.jpg",
          "/assets/products/9300000386611069/img_3.jpg",
          "/assets/products/9300000386611069/img_4.jpg",
          "/assets/products/9300000386611069/img_5.jpg",
          "/assets/products/9300000386611069/img_6.jpg",
          "/assets/products/9300000386611069/img_7.jpg",
          "/assets/products/9300000386611069/img_8.jpg",
          "/assets/products/9300000386611069/img_9.jpg",
          "/assets/products/9300000386611069/img_10.jpg",
          "/assets/products/9300000386611069/img_11.jpg",
        ],
      },
      {
        id: "kattenjas-30cm",
        ean: "6156813495442",
        label: "M (30 cm)",
        price: 40.99,
        specs: { "Jaslengte": "30 cm", "Materiaal voering": "fleece", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/kattenjas-30cm/img_1.jpg",
        images: [
          "/assets/products/kattenjas-30cm/img_1.jpg",
          "/assets/products/kattenjas-30cm/img_2.jpg",
          "/assets/products/kattenjas-30cm/img_3.jpg",
          "/assets/products/kattenjas-30cm/img_4.jpg",
          "/assets/products/kattenjas-30cm/img_5.jpg",
          "/assets/products/kattenjas-30cm/img_6.jpg",
          "/assets/products/kattenjas-30cm/img_7.jpg",
          "/assets/products/kattenjas-30cm/img_8.jpg",
          "/assets/products/kattenjas-30cm/img_9.jpg",
          "/assets/products/kattenjas-30cm/img_10.jpg",
          "/assets/products/kattenjas-30cm/img_11.jpg",
        ],
      },
    ],
  },
  {
    slug: "kattenjas-naaktkat",
    name: "Kattenjas Naaktkat",
    category: "cat-clothing",
    description: "Geef je naaktkat extra warmte en bescherming tijdens koude dagen met deze kattenjas. Deze jas is speciaal geschikt voor haarloze katten, zoals de Sphynx, die geen vacht hebben om hen tegen kou te beschermen. De jas is voorzien van een zachte fleecevoering en vormt een warme laag rondom het lichaam tijdens koude herfst- en winterdagen. De buitenzijde helpt beschermen tegen regen en wind. Dankzij de reflecterende strip is je kat beter zichtbaar wanneer de jas wordt gebruikt bij weinig licht. Let op: maat 25 cm verwijst naar de ruglengte van de jas. Meet je kat vanaf de nek tot aan de staartaanzet voordat je een maat bestelt.",
    shortDescription: "Warme kattenjas speciaal voor naaktkatten zoals de Sphynx, ruglengte 25 cm.",
    features: [
      "Speciaal geschikt voor naaktkatten en haarloze katten, zoals de Sphynx.",
      "Zachte fleecevoering: vormt een warme laag rondom het lichaam.",
      "Waterdicht en windbestendig: beschermt tegen regen en wind.",
      "Reflecterend detail: voor betere zichtbaarheid bij weinig licht.",
    ],
    variants: [
      {
        id: "9300000386622845",
        label: "25 cm",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000386622845",
        specs: { "Ruglengte": "25 cm", "Speciaal voor": "naaktkatten / haarloze katten", "Materiaal voering": "fleece", "Waterdicht": "ja", "Windbestendig": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000386622845/img_1.jpg",
        images: [
          "/assets/products/9300000386622845/img_1.jpg",
          "/assets/products/9300000386622845/img_2.jpg",
          "/assets/products/9300000386622845/img_3.jpg",
          "/assets/products/9300000386622845/img_4.jpg",
          "/assets/products/9300000386622845/img_5.jpg",
          "/assets/products/9300000386622845/img_6.jpg",
          "/assets/products/9300000386622845/img_7.jpg",
          "/assets/products/9300000386622845/img_8.jpg",
          "/assets/products/9300000386622845/img_9.jpg",
          "/assets/products/9300000386622845/img_10.jpg",
        ],
      },
    ],
  },
  {
    slug: "kattenjas-fluo-geelgroen",
    name: "Kattenjas Fluo Geelgroen",
    category: "cat-clothing",
    description: "Geef je kat extra warmte en betere zichtbaarheid tijdens begeleide buitenmomenten met deze fluo geelgroene kattenjas. De jas is bijzonder geschikt voor katten met weinig of geen vacht, zoals de Sphynx, die juist extra warmte kunnen gebruiken. De opvallende fluorescerende kleur valt overdag op, en de reflecterende banden rond borst en buik kaatsen invallend licht terug, bijvoorbeeld van koplampen of straatverlichting. De binnenzijde heeft een zachte fleecevoering met een kleine fleece flap in de nek, en de jas heeft een capuchon. Op de rug zit een opening voor de lijn, zodat je een tuigje onder de jas kunt laten zitten tijdens een wandeling. De jas sluit met verstelbaar klittenband bij borst en buik. Let op: de maat is de jaslengte. Meet je kat staand van de basis van de nek tot de staartaanzet. Maat S heeft een jaslengte van 25 cm en past bij een ruglengte van 23 tot 27 cm, maat M heeft een jaslengte van 30 cm en past bij een ruglengte van 28 tot 32 cm.",
    shortDescription: "Fluo geelgroene kattenjas met reflecterende banden, fleecevoering, capuchon en tuigopening.",
    features: [
      "Fluo geelgroen met reflecterende banden rond borst en buik: beter zichtbaar bij weinig licht wanneer er licht op valt.",
      "Zachte fleecevoering met fleece flap in de nek: extra warmte, ook voor katten zonder vacht zoals de Sphynx.",
      "Capuchon: extra bedekking tijdens koude buitenmomenten.",
      "Opening op de rug voor een tuigje: lijn bevestigen zonder het jasje uit te trekken.",
      "Verstelbaar klittenband bij borst en buik: aan te passen aan de bouw van je kat.",
      "Twee maten: jaslengte 25 cm (S) en 30 cm (M).",
    ],
    badge: 'new',
    variants: [
      {
        id: "9300000412841190",
        label: "S (25 cm)",
        price: 39.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000412841190",
        specs: { "Jaslengte": "25 cm", "Past bij ruglengte": "23 tot 27 cm", "Rasvoorbeeld": "kleine katten en naaktkatten, zoals een Sphynx", "Kleur": "fluo geelgroen", "Materiaal voering": "fleece", "Sluiting": "verstelbaar klittenband bij borst en buik", "Capuchon": "ja", "Tuigopening op de rug": "ja", "Reflecterend": "ja" },
        image: "/assets/products/9300000412841190/img_1.jpg",
        images: [
          "/assets/products/9300000412841190/img_1.jpg",
          "/assets/products/9300000412841190/img_2.jpg",
          "/assets/products/9300000412841190/img_3.jpg",
          "/assets/products/9300000412841190/img_4.jpg",
          "/assets/products/9300000412841190/img_5.jpg",
          "/assets/products/9300000412841190/img_6.jpg",
          "/assets/products/9300000412841190/img_7.jpg",
        ],
      },
      {
        id: "kattenjas-fluo-geelgroen-30cm",
        ean: "6156813515577",
        label: "M (30 cm)",
        price: 40.99,
        specs: { "Jaslengte": "30 cm", "Past bij ruglengte": "28 tot 32 cm", "Rasvoorbeeld": "katten en naaktkatten, zoals een Sphynx", "Kleur": "fluo geelgroen", "Materiaal voering": "fleece", "Sluiting": "verstelbaar klittenband bij borst en buik", "Capuchon": "ja", "Tuigopening op de rug": "ja", "Reflecterend": "ja" },
        image: "/assets/products/kattenjas-fluo-geelgroen-30cm/img_1.jpg",
        images: [
          "/assets/products/kattenjas-fluo-geelgroen-30cm/img_1.jpg",
          "/assets/products/kattenjas-fluo-geelgroen-30cm/img_2.jpg",
          "/assets/products/kattenjas-fluo-geelgroen-30cm/img_3.jpg",
          "/assets/products/kattenjas-fluo-geelgroen-30cm/img_4.jpg",
          "/assets/products/kattenjas-fluo-geelgroen-30cm/img_5.jpg",
          "/assets/products/kattenjas-fluo-geelgroen-30cm/img_6.jpg",
          "/assets/products/kattenjas-fluo-geelgroen-30cm/img_7.jpg",
        ],
      },
    ],
  },
  /**
   * De twee kattenjassen van november 2026. Het zijn dezelfde modellen
   * als de hondenjassen hierboven, maar in kattenmaten; de tekst komt
   * dan ook van die listings plus wat er op de maat- en detailfoto's
   * zelf staat.
   *
   * Let op dat de ruglengtes per model verschillen: de antracieten gaat
   * van 23-27 naar 28-32 cm, die met het tuig van 24-27 naar 28-31 cm.
   * Dat staat zo op de maatfoto's en is dus geen typefout.
   */
  {
    slug: "kattenjas-antraciet",
    name: "Kattenjas Antraciet",
    category: "cat-clothing",
    description: "Een antracietkleurige winterjas voor de kat, met een hoge col met zachte gebreide binnenrand die de nek warm houdt. De buitenstof is waterafstotend en winddicht: regen parelt eraf in plaats van in de stof te trekken. Binnenin zit een zachte fleecevoering. Over de rug en langs de buikband lopen reflecterende biezen die oplichten zodra er licht op valt, zodat je kat in het donker beter te zien is. Op de rug zit een opening voor het tuigje: je laat de lijn erdoorheen lopen naar het tuig onder de jas, en de jas blijft tijdens de wandeling gewoon zitten. Verkrijgbaar in maat S met een jaslengte van 25 cm en maat M met een jaslengte van 30 cm. Meet je kat staand van de basis van de nek, waar de halsband ligt, tot de staartaanzet.",
    shortDescription: "Waterafstotende en winddichte antracieten kattenjas met hoge col, fleecevoering en reflecterende biezen, in maat S en M.",
    features: [
      "Waterafstotend en winddicht: regen parelt van de stof af.",
      "Hoge col met zachte gebreide binnenrand: houdt de nek warm.",
      "Zachte fleecevoering: een warme laag rondom het lichaam.",
      "Reflecterende biezen en buikband: lichten op in het donker.",
      "Opening op de rug voor het tuigje: de lijn erdoorheen, de jas blijft aan.",
      "Twee maten: jaslengte 25 cm (S) en 30 cm (M).",
    ],
    badge: 'new',
    sections: [
      {
        title: "Welke maat past?",
        body: "Meet je kat terwijl hij staat: van de basis van de nek, waar de halsband ligt, tot de staartaanzet. Maat S heeft een jaslengte van 25 cm en past bij een ruglengte van ongeveer 23 tot 27 cm. Maat M heeft een jaslengte van 30 cm en past bij een ruglengte van ongeveer 28 tot 32 cm. Zit je kat er precies tussenin, neem dan de grotere maat.",
      },
    ],
    included: ["1x kattenjas."],
    variants: [
      {
        id: "kattenjas-antraciet-25cm",
        ean: "6156813657611",
        label: "S (25 cm)",
        price: 39.99,
        specs: {"Jaslengte": "25 cm", "Past bij ruglengte": "23 tot 27 cm", "Kleur": "antraciet", "Materiaal voering": "fleece", "Kraag": "hoge col met gebreide binnenrand", "Tuigopening op de rug": "ja", "Reflecterend": "ja, biezen en buikband", "Waterafstotend": "ja", "Winddicht": "ja"},
        image: "/assets/products/kattenjas-antraciet-25cm/img_1.jpg",
        images: [
          "/assets/products/kattenjas-antraciet-25cm/img_1.jpg",
          "/assets/products/kattenjas-antraciet-25cm/img_2.jpg",
          "/assets/products/kattenjas-antraciet-25cm/img_3.jpg",
          "/assets/products/kattenjas-antraciet-25cm/img_4.jpg",
          "/assets/products/kattenjas-antraciet-25cm/img_5.jpg",
        ],
        imageAlts: [
          "Kat met de antracieten kattenjas aan, van opzij op een witte achtergrond",
          "Maatindicatie: kat met de jas aan, met de bijbehorende ruglengte van 23 tot 27 cm",
          "De lijn gaat door de opening op de rug naar het tuigje onder de jas",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in de regen",
          "De reflecterende biezen en buikband lichten op bij straatverlichting in het donker",
        ],
      },
      {
        id: "kattenjas-antraciet-30cm",
        ean: "6156813979973",
        label: "M (30 cm)",
        price: 40.99,
        specs: {"Jaslengte": "30 cm", "Past bij ruglengte": "28 tot 32 cm", "Kleur": "antraciet", "Materiaal voering": "fleece", "Kraag": "hoge col met gebreide binnenrand", "Tuigopening op de rug": "ja", "Reflecterend": "ja, biezen en buikband", "Waterafstotend": "ja", "Winddicht": "ja"},
        image: "/assets/products/kattenjas-antraciet-30cm/img_1.jpg",
        images: [
          "/assets/products/kattenjas-antraciet-30cm/img_1.jpg",
          "/assets/products/kattenjas-antraciet-30cm/img_2.jpg",
          "/assets/products/kattenjas-antraciet-30cm/img_3.jpg",
          "/assets/products/kattenjas-antraciet-30cm/img_4.jpg",
          "/assets/products/kattenjas-antraciet-30cm/img_5.jpg",
        ],
        imageAlts: [
          "Kat met de antracieten kattenjas aan, van opzij op een witte achtergrond",
          "Maatindicatie: kat met de jas aan, met de bijbehorende ruglengte van 28 tot 32 cm",
          "De lijn gaat door de opening op de rug naar het tuigje onder de jas",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in de regen",
          "De reflecterende biezen en buikband lichten op bij straatverlichting in het donker",
        ],
      },
    ],
  },
  {
    slug: "kattenjas-tuig",
    // De kleur hoort sinds november 2026 in de naam: er staan nu drie
    // kattenjassen met ingebouwd tuig naast elkaar. De slug blijft
    // `kattenjas-tuig`, want die staat in links en zoekresultaten.
    name: "Kattenjas met Ingebouwd Tuig – Grijs",
    category: "cat-clothing",
    description: "Een grijsmelange winterjas met het tuigje er al in: over de rug lopen verstelbare banden met een D-ring, zodat je de lijn direct aan de jas vastklikt en er geen los tuigje meer onder hoeft. De jas gaat open met een rits over de rug. De buitenstof is waterafstotend, regen parelt eraf, en de binnenkant is gevoerd met zachte fleece, met een hoge zwarte kraag in de nek. De banden van het tuig zijn reflecterend en lichten op zodra er licht op valt, zodat je kat in het donker beter te zien is. Verkrijgbaar in maat S met een jaslengte van 25 cm en maat M met een jaslengte van 30 cm. Meet je kat staand van de basis van de nek, waar de halsband ligt, tot de staartaanzet.",
    shortDescription: "Waterafstotende grijze kattenjas met een ingebouwd tuig met D-ring, reflecterende banden en fleecevoering, in maat S en M.",
    features: [
      "Ingebouwd tuig met D-ring op de rug: klik de lijn direct vast, zonder los tuigje eronder.",
      "Reflecterende tuigbanden: beter zichtbaar in het donker.",
      "Waterafstotende buitenstof: regen parelt eraf tijdens een natte wandeling.",
      "Gevoerd met zachte fleece, met een hoge kraag in de nek.",
      "Rits over de rug: de jas gaat open en dicht zonder over de kop te hoeven.",
      "Twee maten: jaslengte 25 cm (S) en 30 cm (M).",
    ],
    badge: 'new',
    sections: [
      {
        title: "Welke maat past?",
        body: "Meet je kat terwijl hij staat: van de basis van de nek, waar de halsband ligt, tot de staartaanzet. Maat S heeft een jaslengte van 25 cm en past bij een ruglengte van ongeveer 24 tot 27 cm. Maat M heeft een jaslengte van 30 cm en past bij een ruglengte van ongeveer 28 tot 31 cm. De tuigbanden zijn verstelbaar, dus zit je kat er tussenin, neem dan de grotere maat.",
      },
    ],
    included: ["1x kattenjas met ingebouwd tuig."],
    variants: [
      {
        id: "kattenjas-tuig-25cm",
        ean: "6156813576585",
        label: "S (25 cm)",
        price: 39.99,
        // Was uitverkocht van 25 tot 27 november 2026 en ligt er weer.
        specs: {"Jaslengte": "25 cm", "Past bij ruglengte": "24 tot 27 cm", "Kleur": "grijs melange met zwart", "Materiaal voering": "fleece", "Ingebouwd tuig": "ja, met D-ring op de rug", "Sluiting": "rits over de rug", "Verstelbaar": "ja, reflecterende tuigbanden", "Reflecterend": "ja", "Waterafstotend": "ja"},
        image: "/assets/products/kattenjas-tuig-25cm/img_1.jpg",
        images: [
          "/assets/products/kattenjas-tuig-25cm/img_1.jpg",
          "/assets/products/kattenjas-tuig-25cm/img_2.jpg",
          "/assets/products/kattenjas-tuig-25cm/img_3.jpg",
          "/assets/products/kattenjas-tuig-25cm/img_4.jpg",
          "/assets/products/kattenjas-tuig-25cm/img_5.jpg",
        ],
        imageAlts: [
          "Kat met de grijze kattenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Maatindicatie: kat met de jas aan, met de bijbehorende ruglengte van 24 tot 27 cm",
          "De lijn vastgeklikt aan de D-ring op de rug van het ingebouwde tuig",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in het bos",
          "De reflecterende tuigbanden lichten op bij straatverlichting in het donker",
        ],
      },
      {
        id: "kattenjas-tuig-30cm",
        ean: "6156813629618",
        label: "M (30 cm)",
        price: 40.99,
        specs: {"Jaslengte": "30 cm", "Past bij ruglengte": "28 tot 31 cm", "Kleur": "grijs melange met zwart", "Materiaal voering": "fleece", "Ingebouwd tuig": "ja, met D-ring op de rug", "Sluiting": "rits over de rug", "Verstelbaar": "ja, reflecterende tuigbanden", "Reflecterend": "ja", "Waterafstotend": "ja"},
        image: "/assets/products/kattenjas-tuig-30cm/img_1.jpg",
        images: [
          "/assets/products/kattenjas-tuig-30cm/img_1.jpg",
          "/assets/products/kattenjas-tuig-30cm/img_2.jpg",
          "/assets/products/kattenjas-tuig-30cm/img_3.jpg",
          "/assets/products/kattenjas-tuig-30cm/img_4.jpg",
          "/assets/products/kattenjas-tuig-30cm/img_5.jpg",
        ],
        imageAlts: [
          "Kat met de grijze kattenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Maatindicatie: kat met de jas aan, met de bijbehorende ruglengte van 28 tot 31 cm",
          "De lijn vastgeklikt aan de D-ring op de rug van het ingebouwde tuig",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in het bos",
          "De reflecterende tuigbanden lichten op bij straatverlichting in het donker",
        ],
      },
    ],
  },
  /**
   * Prijzen, bol-id's en EAN's komen van de eigen bol-listings van
   * oktober 2026, net als bij de rest van dit bestand.
   *
   * TODO verzendgewicht: staat niet op de bol-listing en is hier dus
   * ook niet ingevuld.
   * TODO reflectie: bol vermeldt bij de twee LED-producten
   * "Reflecterend: ja". Dat staat hier bewust niet in de tekst, omdat
   * het niet los is nagemeten.
   */
  {
    slug: "led-halsband-kleine-honden-rood",
    name: "LED Halsband Hond",
    seoTitle: "LED Halsband Hond 20-30 cm Rood",
    category: "dog-walking",
    badge: 'new',
    description:
      "Deze LED-halsband licht fel rood op, zodat je kleine hond van ver opvalt bij fietsers en automobilisten. Ideaal voor avond- en ochtendwandelingen in de herfst en winter. De halsband is direct klaar voor gebruik: de CR2032-batterij zit er al in, opladen hoeft niet. Met één knop wissel je tussen continu aan, snel knipperen en langzaam knipperen.",
    shortDescription:
      "Fel rode LED-halsband voor kleine honden, 20-30 cm verstelbaar, met 3 lichtstanden en een batterij die er al in zit.",
    features: [
      "3 lichtstanden: continu aan, snel knipperen en langzaam knipperen.",
      "Bediening met één knop, verwerkt in de halsband.",
      "Direct klaar voor gebruik: de CR2032-batterij is al geplaatst, opladen is niet nodig.",
      "Batterijduur (indicatie): ± 10-15 uur continu of ± 20-30 uur knipperend.",
      "Batterij zelf te vervangen; een CR2032 koop je overal.",
      "Duurzame LED in een lichtgevende buis.",
      "Spatwaterdicht: kan tegen regen en natte grasvelden.",
      "Traploos verstelbaar van 20 tot 30 cm halsomvang.",
      "Stevige klikgesp en metalen D-ring voor de riem.",
    ],
    sections: [
      {
        title: "Geschikt voor",
        body:
          "Kleine honden met een halsomvang van 20 tot 30 cm, zoals Chihuahua, Yorkshire terriër, Maltezer en dwergpinscher. Meet de nek van je hond op en houd twee vingers ruimte tussen halsband en nek.",
      },
      {
        title: "Batterij vervangen",
        ordered: true,
        items: [
          "Schuif het batterijkastje uit het vakje bij de D-ring.",
          "Draai de 4 schroefjes los met een kleine kruiskopschroevendraaier (PH00) en haal het deksel eraf.",
          "Leg een nieuwe CR2032 onder het metalen klemmetje, met de pluskant (de kant met tekst) naar boven.",
          "Plaats het deksel terug, draai de schroefjes vast en schuif het kastje terug in het vakje.",
        ],
      },
    ],
    included: ["1x LED-halsband met geplaatste CR2032-batterij."],
    notIncluded: "riem, schroevendraaier en reservebatterij.",
    safetyNote:
      "Houd knoopcellen buiten bereik van kinderen en huisdieren. Inslikken is gevaarlijk.",
    variants: [
      {
        id: "9300000430046468",
        label: "20-30 cm",
        price: 19.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000430046468",
        ean: "6156811190165",
        specs: {
          "Halsomvang": "20-30 cm, traploos verstelbaar",
          "Breedte": "ca. 2,5 cm",
          "Kleur": "zwart met rood licht",
          "Materiaal": "nylon",
          "Lichtstanden": "continu aan, snel knipperen, langzaam knipperen",
          "Batterij": "1x CR2032 (3V), al geplaatst",
          "Batterijduur (indicatie)": "± 10-15 uur continu, ± 20-30 uur knipperend",
          "Waterbestendigheid": "spatwaterdicht, niet onderdompelen",
        },
        image: "/assets/products/9300000430046468/img_1.jpg",
        images: [
          "/assets/products/9300000430046468/img_1.jpg",
          "/assets/products/9300000430046468/img_2.jpg",
          "/assets/products/9300000430046468/img_3.jpg",
          "/assets/products/9300000430046468/img_4.jpg",
          "/assets/products/9300000430046468/img_5.jpg",
          "/assets/products/9300000430046468/img_6.jpg",
          "/assets/products/9300000430046468/img_7.jpg",
          "/assets/products/9300000430046468/img_8.jpg",
        ],
        imageAlts: [
          "Chihuahua met rood oplichtende LED-halsband, op een witte achtergrond",
          "Chihuahua met oplichtende rode LED-halsband op straat in het donker",
          "Rode LED-halsband met de drie lichtstanden: continu aan, snel knipperen en langzaam knipperen",
          "Batterijkastje van de LED-halsband open, met CR2032-batterij, schroefjes en schroevendraaier",
          "Details van de LED-halsband: lichtgevende buis, klikgesp, metalen D-ring en batterijvakje met drukknop",
          "Chihuahua van opzij met de LED-halsband om, bij de uitleg over halsomvang 20 tot 30 cm",
          "Chihuahua met oplichtende LED-halsband in de regen op natte stoeptegels",
          "De LED-halsband uitgevouwen, zoals hij in de verpakking zit",
        ],
      },
    ],
  },
  {
    slug: "led-hondenriem-usb-oplaadbaar-120-cm",
    name: "LED Hondenriem",
    seoTitle: "LED Hondenriem 120 cm, USB-oplaadbaar",
    category: "dog-walking",
    badge: 'new',
    description:
      "Een hondenriem van 120 cm met een blauwe LED-strip die over de hele lengte meeloopt, zodat jij en je hond in het donker beter opvallen in het verkeer. De riem laad je op via de meegeleverde USB-kabel, dus losse batterijen heb je niet nodig. Met de knop op het kastje wissel je tussen continu licht en twee knipperstanden. De gewatteerde handlus ligt prettig in de hand en de chromen karabijnhaak klik je vast aan de halsband of het tuigje van je hond.",
    shortDescription:
      "Hondenriem van 120 cm met blauwe LED-strip, oplaadbaar via USB, met 3 lichtstanden en een gewatteerde handlus.",
    features: [
      "Blauwe LED-strip over de volle lengte van de riem.",
      "3 lichtstanden: continu aan, langzaam knipperen en snel knipperen.",
      "Oplaadbaar via micro-USB; de USB-kabel zit erbij, losse batterijen zijn niet nodig.",
      "Laadtijd ± 3 uur.",
      "Brandduur (indicatie): 1-2 uur continu, 2-3 uur knipperend.",
      "Gewatteerde handlus, prettig vast bij een trekkende hond.",
      "Chromen karabijnhaak en 25 mm breed nylon band.",
      "Spatwaterdicht: kan tegen regen, niet onderdompelen.",
    ],
    sections: [
      {
        title: "Geschikt voor",
        body:
          "Middelgrote en grote honden. De band van 25 mm en de zware karabijnhaak zijn te log voor kleine honden. Met 120 cm heeft je hond genoeg ruimte om te lopen, en houd je hem kort genoeg voor controle in het verkeer.",
      },
      {
        title: "Opladen",
        ordered: true,
        items: [
          "Zet de verlichting uit.",
          "Open het klepje aan de zijkant van het bedieningskastje.",
          "Sluit de USB-kabel aan op een laptop, pc of USB-adapter.",
          "Na ± 3 uur: kabel eruit en het klepje weer dicht.",
        ],
      },
    ],
    included: ["1x LED-hondenriem, 120 cm x 25 mm.", "1x USB-kabel (micro-USB)."],
    notIncluded: "halsband en USB-adapter.",
    variants: [
      {
        id: "9300000429971240",
        label: "120 cm",
        price: 24.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000429971240",
        ean: "6156811070016",
        specs: {
          "Lengte": "120 cm",
          "Breedte": "25 mm",
          "Kleur": "zwart met blauw licht",
          "Materiaal": "nylon",
          "Lichtstanden": "continu aan, langzaam knipperen, snel knipperen",
          "Opladen": "micro-USB, kabel meegeleverd",
          "Laadtijd": "± 3 uur",
          "Brandduur (indicatie)": "1-2 uur continu, 2-3 uur knipperend",
          "Handvat": "gewatteerde handlus",
          "Sluiting": "chromen karabijnhaak",
          "Waterbestendigheid": "spatwaterdicht, niet onderdompelen",
        },
        image: "/assets/products/9300000429971240/img_1.jpg",
        images: [
          "/assets/products/9300000429971240/img_1.jpg",
          "/assets/products/9300000429971240/img_2.jpg",
          "/assets/products/9300000429971240/img_3.jpg",
          "/assets/products/9300000429971240/img_4.jpg",
          "/assets/products/9300000429971240/img_5.jpg",
          "/assets/products/9300000429971240/img_6.jpg",
          "/assets/products/9300000429971240/img_7.jpg",
          "/assets/products/9300000429971240/img_8.jpg",
        ],
        imageAlts: [
          "Labrador zittend naast de opgerolde LED-hondenriem met blauw oplichtende strip",
          "Hand houdt de blauw oplichtende LED-hondenriem vast tijdens een avondwandeling met een labrador",
          "De LED-hondenriem met de drie lichtstanden en de brandduur per stand",
          "De LED-hondenriem wordt met de meegeleverde USB-kabel op een laptop opgeladen",
          "Details van de LED-hondenriem: gewatteerde handgreep, knop op het bedieningskastje, metalen karabijnhaak en de 25 mm brede band",
          "Iemand laat een labrador uit aan de blauw oplichtende riem van 120 cm",
          "Labrador aan de oplichtende LED-hondenriem in de regen",
          "De opgerolde LED-hondenriem naast de meegeleverde USB-kabel",
        ],
      },
    ],
  },
  {
    slug: "draagtas-hond-kat-tot-9-kg-blauw",
    name: "Draagtas Hond & Kat",
    seoTitle: "Draagtas Hond en Kat tot 9 kg, 50 cm",
    category: "pet-travel",
    badge: 'new',
    description:
      "Met deze draagtas neem je je kleine hond of kat overal ontspannen mee naartoe: naar de dierenarts, in de auto, met de trein of een dagje de stad in. Door het gaas aan drie kanten krijgt je dier volop frisse lucht en kan het naar buiten kijken. Via de voorkant of de bovenkant zet je je dier er makkelijk in en haal je het er weer uit.",
    shortDescription:
      "Draagtas van 50 cm voor honden en katten tot 9 kg, met gaas aan drie kanten, twee openingen en een afneembare schouderband.",
    features: [
      "Twee openingen: de bovenkant opent als klep, de voorkant rits je open of helemaal los.",
      "Gaas aan drie kanten voor ventilatie en zicht; de vierde kant is dicht en heeft een ritsvak.",
      "Uitneembare bodemplaat met elastieken voor een stevige, vlakke bodem.",
      "Extra goed dicht: draaislot op de bovenkant en ritsen die met een lusje aan elkaar vastzitten.",
      "Kort veiligheidslijntje met karabijnhaak aan de binnenkant, plus meerdere punten om je dier extra vast te zetten.",
      "Draag hem aan de handvatten met klittenbandgreep of aan de afneembare, verstelbare schouderband met antislip schouderstuk.",
      "Ritsvak voor dierenpaspoort, poepzakjes of snacks.",
      "Pootjes onder de bodem, zodat de tas niet direct op een natte of vieze ondergrond staat.",
    ],
    sections: [
      {
        title: "Welke maat past?",
        body:
          "Meet je dier op voordat je bestelt. Het moet in de tas rechtop kunnen staan, kunnen liggen en zich kunnen omdraaien. De tas is 50 x 28 x 30 cm en geschikt voor kleine honden, katten en andere kleine huisdieren tot 9 kg.",
      },
      {
        title: "Schoonmaken",
        body: "Wasbaar op 30 °C. Haal eerst de bodemplaat eruit.",
      },
    ],
    included: ["1x draagtas met uitneembare bodemplaat.", "1x afneembare, verstelbare schouderband."],
    notIncluded: "kussen of dekentje.",
    variants: [
      {
        id: "9300000428933517",
        label: "50 cm",
        price: 49.99,
        bolUrl: "https://www.bol.com/nl/p/-/9300000428933517",
        ean: "6156810652664",
        specs: {
          "Afmetingen": "50 x 28 x 30 cm (l x b x h)",
          "Geschikt voor": "kleine honden, katten en andere kleine huisdieren tot 9 kg",
          "Materiaal": "polyester",
          "Kleur": "blauw met zwart",
          "Sluiting": "ritsen en draaislot",
          "Ventilatie": "gaas aan drie kanten",
          "Dragen": "handvatten met klittenbandgreep of afneembare schouderband",
          "Wassen": "wasbaar op 30 °C, bodemplaat eerst verwijderen",
        },
        image: "/assets/products/9300000428933517/img_1.jpg",
        images: [
          "/assets/products/9300000428933517/img_1.jpg",
          "/assets/products/9300000428933517/img_2.jpg",
          "/assets/products/9300000428933517/img_3.jpg",
          "/assets/products/9300000428933517/img_4.jpg",
          "/assets/products/9300000428933517/img_5.jpg",
          "/assets/products/9300000428933517/img_6.jpg",
          "/assets/products/9300000428933517/img_7.jpg",
          "/assets/products/9300000428933517/img_8.jpg",
        ],
        imageAlts: [
          "Blauwe draagtas met een pomeriaan die door de open bovenklep naar buiten kijkt, met de schouderband ernaast",
          "Vrouw draagt de blauwe draagtas met een pomeriaan erin langs een gracht",
          "De draagtas met de afmetingen erbij: 50 cm lang, 28 cm breed en 30 cm hoog",
          "De draagtas met de voorkant open en de bovenklep opzij, met een pomeriaan die eruit stapt",
          "Details van de draagtas: draaislot, veiligheidslijntje aan de binnenkant, ritsvak en antislip schouderpad",
          "Details van de draagtas: uitneembare bodemplaat, pootjes onder de bodem, handgreep met klittenband en het gaas aan drie kanten",
          "De draagtas met een pomeriaan erin, vastgezet op de achterbank van een auto",
          "Rode kat die door de open voorkant van de blauwe draagtas naar buiten kijkt",
        ],
      },
    ],
  },
  /**
   * Vier nieuwe producten, november 2026. De foto's staan per variant in
   * een eigen map onder public/assets/products/, met de slug als
   * mapnaam - deze producten hebben nog geen bol-listing en dus geen
   * bol-id om op te vernoemen.
   *
   * Prijzen en EAN's komen van de eigen bol-listings van november 2026.
   * Er is geen voorraadadministratie, dus `inStock` blijft hier weg; zet
   * hem per variant op false zodra er iets uitverkocht is.
   */
  {
    slug: "hondenjas-grijs-rits",
    name: "Hondenjas Grijs met Rits",
    category: "dog-clothing",
    description: "Een grijsmelange winterjas die over de hele rug openritst, zodat je hem plat neerlegt en je hond er zo in stapt. Handig bij een hond die niet graag iets over zijn kop krijgt. De buitenstof is waterafstotend: regen parelt eraf in plaats van in de stof te trekken. Binnenin zit een zachte fleecevoering en in de nek een hoge kraag die de wind tegenhoudt. Over de rug lopen verstelbare banden die het licht van koplampen en straatverlichting terugkaatsen, met D-ringen waaraan je de lijn direct vastklikt. De opening op de rug laat het tuigje onder de jas zitten, zodat de jas tijdens het uitlaten gewoon aan blijft. Verkrijgbaar in zes jaslengtes van 25 tot 50 cm. Kies op ruglengte, gemeten van de basis van de nek tot de staartaanzet; het ras op de foto is slechts een voorbeeld.",
    shortDescription: "Waterafstotende grijze winterjas met een rits over de hele rug, fleecevoering en reflecterende banden, in zes maten.",
    features: [
      "Rits over de hele rug: leg de jas open neer en laat je hond erin stappen, in plaats van hem over de kop te trekken.",
      "Waterafstotende buitenstof: regen parelt eraf tijdens een natte wandeling.",
      "Zachte fleecevoering met hoge kraag: houdt je hond warm en de wind uit de nek.",
      "Verstelbare reflecterende banden: beter zichtbaar in het donker en aan te passen aan de bouw van je hond.",
      "Opening op de rug met D-ringen: klik de lijn direct vast en laat het tuigje onder de jas zitten.",
      "Zes jaslengtes van 25 tot 50 cm: meet de ruglengte van je hond voor de juiste maat.",
    ],
    badge: 'new',
    sections: [
      {
        title: "Welke maat past?",
        body: "Meet de ruglengte van je hond terwijl hij staat: van de basis van de nek, waar de halsband ligt, tot de staartaanzet. Kies de jaslengte die daarbij hoort. Zit je ertussenin, neem dan de grotere maat; de banden zijn verstelbaar. Het ras op de foto is een voorbeeld, geen maatadvies - meet altijd je eigen hond.",
      },
    ],
    included: ["1x hondenjas."],
    variants: [
      {
        id: "hondenjas-grijs-rits-25cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156811672678",
        ean: "6156811672678",
        label: "XXS",
        price: 39.99,
        // Was uitverkocht van 25 tot 27 november 2026 en ligt er weer.
        specs: {"Jaslengte": "25 cm", "Past bij ruglengte": "23 tot 27 cm", "Rasvoorbeeld": "Chihuahua, dwergpinscher", "Kleur": "grijs melange met zwart", "Materiaal buitenzijde": "waterafstotend polyester", "Materiaal voering": "fleece", "Sluiting": "rits over de hele rug", "Tuigopening op de rug": "ja, met D-ringen voor de lijn", "Verstelbaar": "ja, reflecterende banden", "Reflecterend": "ja", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-grijs-rits-25cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-grijs-rits-25cm/img_1.jpg",
          "/assets/products/hondenjas-grijs-rits-25cm/img_2.jpg",
          "/assets/products/hondenjas-grijs-rits-25cm/img_3.jpg",
          "/assets/products/hondenjas-grijs-rits-25cm/img_4.jpg",
          "/assets/products/hondenjas-grijs-rits-25cm/img_5.jpg",
          "/assets/products/hondenjas-grijs-rits-25cm/img_6.jpg",
          "/assets/products/hondenjas-grijs-rits-25cm/img_7.jpg",
          "/assets/products/hondenjas-grijs-rits-25cm/img_8.jpg",
        ],
        imageAlts: [
          "Chihuahua met de grijze hondenjas aan, van opzij op een witte achtergrond",
          "Maatindicatie: Chihuahua met de jas aan, met de bijbehorende ruglengte van 23 tot 27 cm",
          "De lijn vastgeklikt aan de D-ring op de rug, over het tuigje heen",
          "De jas helemaal opengeritst en plat neergelegd, met de openingen voor het tuigje",
          "De reflecterende banden lichten op bij straatverlichting tijdens een avondwandeling",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in de regen",
          "Details: clip met D-ringen, waterafstotende buitenstof, hoge kraag met fleece en verstelbare reflecterende banden",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-grijs-rits-30cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156811688662",
        ean: "6156811688662",
        label: "XS",
        price: 40.99,
        specs: {"Jaslengte": "30 cm", "Past bij ruglengte": "28 tot 32 cm", "Rasvoorbeeld": "Yorkshire terriër, maltezer", "Kleur": "grijs melange met zwart", "Materiaal buitenzijde": "waterafstotend polyester", "Materiaal voering": "fleece", "Sluiting": "rits over de hele rug", "Tuigopening op de rug": "ja, met D-ringen voor de lijn", "Verstelbaar": "ja, reflecterende banden", "Reflecterend": "ja", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-grijs-rits-30cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-grijs-rits-30cm/img_1.jpg",
          "/assets/products/hondenjas-grijs-rits-30cm/img_2.jpg",
          "/assets/products/hondenjas-grijs-rits-30cm/img_3.jpg",
          "/assets/products/hondenjas-grijs-rits-30cm/img_4.jpg",
          "/assets/products/hondenjas-grijs-rits-30cm/img_5.jpg",
          "/assets/products/hondenjas-grijs-rits-30cm/img_6.jpg",
          "/assets/products/hondenjas-grijs-rits-30cm/img_7.jpg",
          "/assets/products/hondenjas-grijs-rits-30cm/img_8.jpg",
        ],
        imageAlts: [
          "Yorkshire terriër met de grijze hondenjas aan, van opzij op een witte achtergrond",
          "Maatindicatie: Yorkshire terriër met de jas aan, met de bijbehorende ruglengte van 28 tot 32 cm",
          "De lijn vastgeklikt aan de D-ring op de rug, over het tuigje heen",
          "De jas helemaal opengeritst en plat neergelegd, met de openingen voor het tuigje",
          "De reflecterende banden lichten op bij straatverlichting tijdens een avondwandeling",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in de regen",
          "Details: clip met D-ringen, waterafstotende buitenstof, hoge kraag met fleece en verstelbare reflecterende banden",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-grijs-rits-35cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156811735786",
        ean: "6156811735786",
        label: "S",
        price: 41.99,
        specs: {"Jaslengte": "35 cm", "Past bij ruglengte": "33 tot 37 cm", "Rasvoorbeeld": "Jack Russell, dwergschnauzer", "Kleur": "grijs melange met zwart", "Materiaal buitenzijde": "waterafstotend polyester", "Materiaal voering": "fleece", "Sluiting": "rits over de hele rug", "Tuigopening op de rug": "ja, met D-ringen voor de lijn", "Verstelbaar": "ja, reflecterende banden", "Reflecterend": "ja", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-grijs-rits-35cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-grijs-rits-35cm/img_1.jpg",
          "/assets/products/hondenjas-grijs-rits-35cm/img_2.jpg",
          "/assets/products/hondenjas-grijs-rits-35cm/img_3.jpg",
          "/assets/products/hondenjas-grijs-rits-35cm/img_4.jpg",
          "/assets/products/hondenjas-grijs-rits-35cm/img_5.jpg",
          "/assets/products/hondenjas-grijs-rits-35cm/img_6.jpg",
          "/assets/products/hondenjas-grijs-rits-35cm/img_7.jpg",
          "/assets/products/hondenjas-grijs-rits-35cm/img_8.jpg",
        ],
        imageAlts: [
          "Jack Russell met de grijze hondenjas aan, van opzij op een witte achtergrond",
          "Maatindicatie: Jack Russell met de jas aan, met de bijbehorende ruglengte van 33 tot 37 cm",
          "De lijn vastgeklikt aan de D-ring op de rug, over het tuigje heen",
          "De jas helemaal opengeritst en plat neergelegd, met de openingen voor het tuigje",
          "De reflecterende banden lichten op bij straatverlichting tijdens een avondwandeling",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in de regen",
          "Details: clip met D-ringen, waterafstotende buitenstof, hoge kraag met fleece en verstelbare reflecterende banden",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-grijs-rits-40cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156812282272",
        ean: "6156812282272",
        label: "M",
        price: 42.99,
        specs: {"Jaslengte": "40 cm", "Past bij ruglengte": "38 tot 42 cm", "Rasvoorbeeld": "dwergschnauzer, kooikerhondje", "Kleur": "grijs melange met zwart", "Materiaal buitenzijde": "waterafstotend polyester", "Materiaal voering": "fleece", "Sluiting": "rits over de hele rug", "Tuigopening op de rug": "ja, met D-ringen voor de lijn", "Verstelbaar": "ja, reflecterende banden", "Reflecterend": "ja", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-grijs-rits-40cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-grijs-rits-40cm/img_1.jpg",
          "/assets/products/hondenjas-grijs-rits-40cm/img_2.jpg",
          "/assets/products/hondenjas-grijs-rits-40cm/img_3.jpg",
          "/assets/products/hondenjas-grijs-rits-40cm/img_4.jpg",
          "/assets/products/hondenjas-grijs-rits-40cm/img_5.jpg",
          "/assets/products/hondenjas-grijs-rits-40cm/img_6.jpg",
          "/assets/products/hondenjas-grijs-rits-40cm/img_7.jpg",
          "/assets/products/hondenjas-grijs-rits-40cm/img_8.jpg",
        ],
        imageAlts: [
          "Dwergschnauzer met de grijze hondenjas aan, van opzij op een witte achtergrond",
          "Maatindicatie: Dwergschnauzer met de jas aan, met de bijbehorende ruglengte van 38 tot 42 cm",
          "De lijn vastgeklikt aan de D-ring op de rug, over het tuigje heen",
          "De jas helemaal opengeritst en plat neergelegd, met de openingen voor het tuigje",
          "De reflecterende banden lichten op bij straatverlichting tijdens een avondwandeling",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in de regen",
          "Details: clip met D-ringen, waterafstotende buitenstof, hoge kraag met fleece en verstelbare reflecterende banden",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-grijs-rits-45cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156812371310",
        ean: "6156812371310",
        label: "L",
        price: 43.99,
        specs: {"Jaslengte": "45 cm", "Past bij ruglengte": "43 tot 47 cm", "Rasvoorbeeld": "beagle, shetland sheepdog", "Kleur": "grijs melange met zwart", "Materiaal buitenzijde": "waterafstotend polyester", "Materiaal voering": "fleece", "Sluiting": "rits over de hele rug", "Tuigopening op de rug": "ja, met D-ringen voor de lijn", "Verstelbaar": "ja, reflecterende banden", "Reflecterend": "ja", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-grijs-rits-45cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-grijs-rits-45cm/img_1.jpg",
          "/assets/products/hondenjas-grijs-rits-45cm/img_2.jpg",
          "/assets/products/hondenjas-grijs-rits-45cm/img_3.jpg",
          "/assets/products/hondenjas-grijs-rits-45cm/img_4.jpg",
          "/assets/products/hondenjas-grijs-rits-45cm/img_5.jpg",
          "/assets/products/hondenjas-grijs-rits-45cm/img_6.jpg",
          "/assets/products/hondenjas-grijs-rits-45cm/img_7.jpg",
          "/assets/products/hondenjas-grijs-rits-45cm/img_8.jpg",
        ],
        imageAlts: [
          "Beagle met de grijze hondenjas aan, van opzij op een witte achtergrond",
          "Maatindicatie: Beagle met de jas aan, met de bijbehorende ruglengte van 43 tot 47 cm",
          "De lijn vastgeklikt aan de D-ring op de rug, over het tuigje heen",
          "De jas helemaal opengeritst en plat neergelegd, met de openingen voor het tuigje",
          "De reflecterende banden lichten op bij straatverlichting tijdens een avondwandeling",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in de regen",
          "Details: clip met D-ringen, waterafstotende buitenstof, hoge kraag met fleece en verstelbare reflecterende banden",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-grijs-rits-50cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156812636617",
        ean: "6156812636617",
        label: "XL",
        price: 44.99,
        specs: {"Jaslengte": "50 cm", "Past bij ruglengte": "48 tot 52 cm", "Rasvoorbeeld": "border collie, australische herder", "Kleur": "grijs melange met zwart", "Materiaal buitenzijde": "waterafstotend polyester", "Materiaal voering": "fleece", "Sluiting": "rits over de hele rug", "Tuigopening op de rug": "ja, met D-ringen voor de lijn", "Verstelbaar": "ja, reflecterende banden", "Reflecterend": "ja", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-grijs-rits-50cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-grijs-rits-50cm/img_1.jpg",
          "/assets/products/hondenjas-grijs-rits-50cm/img_2.jpg",
          "/assets/products/hondenjas-grijs-rits-50cm/img_3.jpg",
          "/assets/products/hondenjas-grijs-rits-50cm/img_4.jpg",
          "/assets/products/hondenjas-grijs-rits-50cm/img_5.jpg",
          "/assets/products/hondenjas-grijs-rits-50cm/img_6.jpg",
          "/assets/products/hondenjas-grijs-rits-50cm/img_7.jpg",
          "/assets/products/hondenjas-grijs-rits-50cm/img_8.jpg",
        ],
        imageAlts: [
          "Border collie met de grijze hondenjas aan, van opzij op een witte achtergrond",
          "Maatindicatie: Border collie met de jas aan, met de bijbehorende ruglengte van 48 tot 52 cm",
          "De lijn vastgeklikt aan de D-ring op de rug, over het tuigje heen",
          "De jas helemaal opengeritst en plat neergelegd, met de openingen voor het tuigje",
          "De reflecterende banden lichten op bij straatverlichting tijdens een avondwandeling",
          "Regendruppels parelen van de buitenstof af tijdens een wandeling in de regen",
          "Details: clip met D-ringen, waterafstotende buitenstof, hoge kraag met fleece en verstelbare reflecterende banden",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
    ],
  },
  {
    slug: "hondenjas-antraciet",
    name: "Hondenjas Antraciet",
    category: "dog-clothing",
    description: "Een antracietkleurige winterjas met een hoge col die de nek warm houdt. De buitenstof is waterafstotend en winddicht, de binnenkant volledig gevoerd met fleece. Over de rug en langs de buikband lopen reflecterende biezen die oplichten zodra er licht op valt, zodat je hond in de schemering beter te zien is. Op de rug zit een tuigopening met een afdekflap: je haalt de lijn er doorheen en de jas blijft tijdens het uitlaten gewoon zitten. De buikband sluit met een klikgesp en is verstelbaar, zodat de jas ook past bij een hond die smaller of breder gebouwd is. Verkrijgbaar in zes jaslengtes van 25 tot 50 cm. Kies op ruglengte, gemeten van de basis van de nek tot de staartaanzet; het ras op de foto is slechts een voorbeeld.",
    shortDescription: "Waterafstotende en winddichte antracieten winterjas met hoge col, fleecevoering en reflecterende biezen, in zes maten.",
    features: [
      "Waterafstotend en winddicht: regen parelt van de stof af en de wind komt er niet doorheen.",
      "Hoge col met zachte gebreide binnenrand: houdt de nek warm zonder te knellen.",
      "Volledig gevoerd met fleece, met een borststuk met openingen voor de voorpoten.",
      "Reflecterende biezen en buikband: beter zichtbaar tijdens donkere wandelingen.",
      "Tuigopening met afdekflap op de rug: de lijn erdoorheen, de jas blijft aan.",
      "Verstelbare buikband met klikgesp: snel aan en uit, en aan te passen aan de bouw van je hond.",
      "Zes jaslengtes van 25 tot 50 cm: meet de ruglengte van je hond voor de juiste maat.",
    ],
    badge: 'new',
    sections: [
      {
        title: "Welke maat past?",
        body: "Meet de ruglengte van je hond terwijl hij staat: van de basis van de nek, waar de halsband ligt, tot de staartaanzet. Kies de jaslengte die daarbij hoort. Twijfel je tussen twee maten, neem dan de grotere; de buikband is verstelbaar. Het ras op de foto is een voorbeeld, geen maatadvies - meet altijd je eigen hond.",
      },
    ],
    included: ["1x hondenjas."],
    variants: [
      {
        id: "hondenjas-antraciet-25cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156812947904",
        ean: "6156812947904",
        label: "XXS",
        price: 39.99,
        specs: {"Jaslengte": "25 cm", "Past bij ruglengte": "23 tot 27 cm", "Rasvoorbeeld": "Chihuahua, Yorkshire terriër", "Kleur": "antraciet", "Materiaal buitenzijde": "waterafstotend en winddicht polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbare buikband met klikgesp", "Tuigopening op de rug": "ja, met afdekflap", "Kraag": "hoge col met gebreide binnenrand", "Reflecterend": "ja, biezen en buikband", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-antraciet-25cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-antraciet-25cm/img_1.jpg",
          "/assets/products/hondenjas-antraciet-25cm/img_2.jpg",
          "/assets/products/hondenjas-antraciet-25cm/img_3.jpg",
          "/assets/products/hondenjas-antraciet-25cm/img_4.jpg",
          "/assets/products/hondenjas-antraciet-25cm/img_5.jpg",
          "/assets/products/hondenjas-antraciet-25cm/img_6.jpg",
          "/assets/products/hondenjas-antraciet-25cm/img_7.jpg",
          "/assets/products/hondenjas-antraciet-25cm/img_8.jpg",
          "/assets/products/hondenjas-antraciet-25cm/img_9.jpg",
        ],
        imageAlts: [
          "Chihuahua met de antracietkleurige hondenjas aan, van opzij op een witte achtergrond",
          "Hoe je de ruglengte meet: van de nekbasis tot de staartaanzet, hier ongeveer 25 cm",
          "De bovenkant van de jas met de hoge col, de tuigopening en de reflecterende biezen",
          "De binnenkant met fleecevoering, borststuk en de verstelbare buikband met klikgesp",
          "De lijn door de tuigopening op de rug, terwijl de jas gewoon aan blijft",
          "Regen parelt van de waterafstotende stof af tijdens een wandeling",
          "De reflecterende biezen en de buikband lichten op in het donker",
          "Details: hoge col, fleecevoering, tuigopening met afdekflap en verstelbare buikband",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-antraciet-30cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156812958986",
        ean: "6156812958986",
        label: "XS",
        price: 40.99,
        specs: {"Jaslengte": "30 cm", "Past bij ruglengte": "28 tot 32 cm", "Rasvoorbeeld": "Jack Russell, dwergpinscher", "Kleur": "antraciet", "Materiaal buitenzijde": "waterafstotend en winddicht polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbare buikband met klikgesp", "Tuigopening op de rug": "ja, met afdekflap", "Kraag": "hoge col met gebreide binnenrand", "Reflecterend": "ja, biezen en buikband", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-antraciet-30cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-antraciet-30cm/img_1.jpg",
          "/assets/products/hondenjas-antraciet-30cm/img_2.jpg",
          "/assets/products/hondenjas-antraciet-30cm/img_3.jpg",
          "/assets/products/hondenjas-antraciet-30cm/img_4.jpg",
          "/assets/products/hondenjas-antraciet-30cm/img_5.jpg",
          "/assets/products/hondenjas-antraciet-30cm/img_6.jpg",
          "/assets/products/hondenjas-antraciet-30cm/img_7.jpg",
          "/assets/products/hondenjas-antraciet-30cm/img_8.jpg",
          "/assets/products/hondenjas-antraciet-30cm/img_9.jpg",
        ],
        imageAlts: [
          "Jack Russell met de antracietkleurige hondenjas aan, van opzij op een witte achtergrond",
          "Hoe je de ruglengte meet: van de nekbasis tot de staartaanzet, hier ongeveer 30 cm",
          "De bovenkant van de jas met de hoge col, de tuigopening en de reflecterende biezen",
          "De binnenkant met fleecevoering, borststuk en de verstelbare buikband met klikgesp",
          "De lijn door de tuigopening op de rug, terwijl de jas gewoon aan blijft",
          "Regen parelt van de waterafstotende stof af tijdens een wandeling",
          "De reflecterende biezen en de buikband lichten op in het donker",
          "Details: hoge col, fleecevoering, tuigopening met afdekflap en verstelbare buikband",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-antraciet-35cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156813034016",
        ean: "6156813034016",
        label: "S",
        price: 41.99,
        specs: {"Jaslengte": "35 cm", "Past bij ruglengte": "33 tot 37 cm", "Rasvoorbeeld": "Cavalier King Charles, dwergschnauzer", "Kleur": "antraciet", "Materiaal buitenzijde": "waterafstotend en winddicht polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbare buikband met klikgesp", "Tuigopening op de rug": "ja, met afdekflap", "Kraag": "hoge col met gebreide binnenrand", "Reflecterend": "ja, biezen en buikband", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-antraciet-35cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-antraciet-35cm/img_1.jpg",
          "/assets/products/hondenjas-antraciet-35cm/img_2.jpg",
          "/assets/products/hondenjas-antraciet-35cm/img_3.jpg",
          "/assets/products/hondenjas-antraciet-35cm/img_4.jpg",
          "/assets/products/hondenjas-antraciet-35cm/img_5.jpg",
          "/assets/products/hondenjas-antraciet-35cm/img_6.jpg",
          "/assets/products/hondenjas-antraciet-35cm/img_7.jpg",
          "/assets/products/hondenjas-antraciet-35cm/img_8.jpg",
          "/assets/products/hondenjas-antraciet-35cm/img_9.jpg",
        ],
        imageAlts: [
          "Cavalier King Charles met de antracietkleurige hondenjas aan, van opzij op een witte achtergrond",
          "Hoe je de ruglengte meet: van de nekbasis tot de staartaanzet, hier ongeveer 35 cm",
          "De bovenkant van de jas met de hoge col, de tuigopening en de reflecterende biezen",
          "De binnenkant met fleecevoering, borststuk en de verstelbare buikband met klikgesp",
          "De lijn door de tuigopening op de rug, terwijl de jas gewoon aan blijft",
          "Regen parelt van de waterafstotende stof af tijdens een wandeling",
          "De reflecterende biezen en de buikband lichten op in het donker",
          "Details: hoge col, fleecevoering, tuigopening met afdekflap en verstelbare buikband",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-antraciet-40cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156813115159",
        ean: "6156813115159",
        label: "M",
        price: 42.99,
        specs: {"Jaslengte": "40 cm", "Past bij ruglengte": "38 tot 42 cm", "Rasvoorbeeld": "beagle, kooikerhondje", "Kleur": "antraciet", "Materiaal buitenzijde": "waterafstotend en winddicht polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbare buikband met klikgesp", "Tuigopening op de rug": "ja, met afdekflap", "Kraag": "hoge col met gebreide binnenrand", "Reflecterend": "ja, biezen en buikband", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-antraciet-40cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-antraciet-40cm/img_1.jpg",
          "/assets/products/hondenjas-antraciet-40cm/img_2.jpg",
          "/assets/products/hondenjas-antraciet-40cm/img_3.jpg",
          "/assets/products/hondenjas-antraciet-40cm/img_4.jpg",
          "/assets/products/hondenjas-antraciet-40cm/img_5.jpg",
          "/assets/products/hondenjas-antraciet-40cm/img_6.jpg",
          "/assets/products/hondenjas-antraciet-40cm/img_7.jpg",
          "/assets/products/hondenjas-antraciet-40cm/img_8.jpg",
          "/assets/products/hondenjas-antraciet-40cm/img_9.jpg",
        ],
        imageAlts: [
          "Beagle met de antracietkleurige hondenjas aan, van opzij op een witte achtergrond",
          "Hoe je de ruglengte meet: van de nekbasis tot de staartaanzet, hier ongeveer 40 cm",
          "De bovenkant van de jas met de hoge col, de tuigopening en de reflecterende biezen",
          "De binnenkant met fleecevoering, borststuk en de verstelbare buikband met klikgesp",
          "De lijn door de tuigopening op de rug, terwijl de jas gewoon aan blijft",
          "Regen parelt van de waterafstotende stof af tijdens een wandeling",
          "De reflecterende biezen en de buikband lichten op in het donker",
          "Details: hoge col, fleecevoering, tuigopening met afdekflap en verstelbare buikband",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-antraciet-45cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156813116101",
        ean: "6156813116101",
        label: "L",
        price: 43.99,
        specs: {"Jaslengte": "45 cm", "Past bij ruglengte": "43 tot 47 cm", "Rasvoorbeeld": "cockerspaniël, shetland sheepdog", "Kleur": "antraciet", "Materiaal buitenzijde": "waterafstotend en winddicht polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbare buikband met klikgesp", "Tuigopening op de rug": "ja, met afdekflap", "Kraag": "hoge col met gebreide binnenrand", "Reflecterend": "ja, biezen en buikband", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-antraciet-45cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-antraciet-45cm/img_1.jpg",
          "/assets/products/hondenjas-antraciet-45cm/img_2.jpg",
          "/assets/products/hondenjas-antraciet-45cm/img_3.jpg",
          "/assets/products/hondenjas-antraciet-45cm/img_4.jpg",
          "/assets/products/hondenjas-antraciet-45cm/img_5.jpg",
          "/assets/products/hondenjas-antraciet-45cm/img_6.jpg",
          "/assets/products/hondenjas-antraciet-45cm/img_7.jpg",
          "/assets/products/hondenjas-antraciet-45cm/img_8.jpg",
          "/assets/products/hondenjas-antraciet-45cm/img_9.jpg",
        ],
        imageAlts: [
          "Cockerspaniël met de antracietkleurige hondenjas aan, van opzij op een witte achtergrond",
          "Hoe je de ruglengte meet: van de nekbasis tot de staartaanzet, hier ongeveer 45 cm",
          "De bovenkant van de jas met de hoge col, de tuigopening en de reflecterende biezen",
          "De binnenkant met fleecevoering, borststuk en de verstelbare buikband met klikgesp",
          "De lijn door de tuigopening op de rug, terwijl de jas gewoon aan blijft",
          "Regen parelt van de waterafstotende stof af tijdens een wandeling",
          "De reflecterende biezen en de buikband lichten op in het donker",
          "Details: hoge col, fleecevoering, tuigopening met afdekflap en verstelbare buikband",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
      {
        id: "hondenjas-antraciet-50cm",
        bolUrl: "https://www.bol.com/nl/p/-/6156813234201",
        ean: "6156813234201",
        label: "XL",
        price: 44.99,
        specs: {"Jaslengte": "50 cm", "Past bij ruglengte": "48 tot 52 cm", "Rasvoorbeeld": "border collie, australische herder", "Kleur": "antraciet", "Materiaal buitenzijde": "waterafstotend en winddicht polyester", "Materiaal voering": "fleece", "Sluiting": "verstelbare buikband met klikgesp", "Tuigopening op de rug": "ja, met afdekflap", "Kraag": "hoge col met gebreide binnenrand", "Reflecterend": "ja, biezen en buikband", "Waterafstotend": "ja"},
        image: "/assets/products/hondenjas-antraciet-50cm/img_1.jpg",
        images: [
          "/assets/products/hondenjas-antraciet-50cm/img_1.jpg",
          "/assets/products/hondenjas-antraciet-50cm/img_2.jpg",
          "/assets/products/hondenjas-antraciet-50cm/img_3.jpg",
          "/assets/products/hondenjas-antraciet-50cm/img_4.jpg",
          "/assets/products/hondenjas-antraciet-50cm/img_5.jpg",
          "/assets/products/hondenjas-antraciet-50cm/img_6.jpg",
          "/assets/products/hondenjas-antraciet-50cm/img_7.jpg",
          "/assets/products/hondenjas-antraciet-50cm/img_8.jpg",
          "/assets/products/hondenjas-antraciet-50cm/img_9.jpg",
        ],
        imageAlts: [
          "Border collie met de antracietkleurige hondenjas aan, van opzij op een witte achtergrond",
          "Hoe je de ruglengte meet: van de nekbasis tot de staartaanzet, hier ongeveer 50 cm",
          "De bovenkant van de jas met de hoge col, de tuigopening en de reflecterende biezen",
          "De binnenkant met fleecevoering, borststuk en de verstelbare buikband met klikgesp",
          "De lijn door de tuigopening op de rug, terwijl de jas gewoon aan blijft",
          "Regen parelt van de waterafstotende stof af tijdens een wandeling",
          "De reflecterende biezen en de buikband lichten op in het donker",
          "Details: hoge col, fleecevoering, tuigopening met afdekflap en verstelbare buikband",
          "Maattabel met de zes jaslengtes van 25 tot 50 cm en de bijbehorende ruglengtes",
        ],
      },
    ],
  },
  {
    slug: "radiatorhangmat-kat",
    name: "Radiatorhangmat Kat",
    category: "cat-play",
    description: "Een hangmat die je over de radiator haakt, zodat katten op de warmste plek van de kamer ligt zonder dat je er een verwarming voor hoeft aan te zetten. Het frame van metaal houdt de mat strak, de hoes van zacht pluche ligt er los overheen en kan er voor de was zo af. Je hangt hem op zonder boren: de twee haken gaan over de bovenrand van de radiator heen, met een dopje eroverheen dat de lak beschermt. Werkt net zo goed aan de rand van een bed of een stevige plank. Gebruik je hem niet, dan vouw je het frame plat en schuif je hem weg.",
    shortDescription: "Hangmat van 45 bij 30 cm die zonder boren over de radiator haakt, met een afneembare, wasbare pluchehoes. Voor katten.",
    features: [
      "Hangt zonder boren: de haken gaan over de bovenrand van de radiator, met een beschermdopje tegen krassen.",
      "Past op een radiator of bedrand van 6 tot 8 cm dik - meet even op voordat je bestelt.",
      "Zacht pluche op een stevig metalen frame.",
      "De hoes gaat eraf en kan in de wasmachine.",
      "Vouwt plat op als je hem even niet gebruikt.",
      "Afmetingen 45 bij 30 cm.",
    ],
    badge: 'new',
    sections: [
      {
        title: "Past hij bij jou aan de radiator?",
        body: "De haken zijn gemaakt voor een radiator of bedrand van 6 tot 8 cm dik. Pak even een liniaal en meet de dikte van je radiator van voor naar achter. Zit je daarboven of daaronder, dan sluiten de haken niet goed aan en hangt de mat scheef. Een plank of een stevige bedrand van dezelfde dikte werkt net zo goed.",
      },
      {
        title: "Schoonmaken",
        body: "Haal de hoes van het frame en was hem op 30 graden. Het frame veeg je af met een vochtige doek.",
      },
    ],
    included: ["1x hangmat met metalen frame.", "1x afneembare pluchehoes.", "2x haak met beschermdopje."],
    variants: [
      {
        id: "radiatorhangmat-kat",
        bolUrl: "https://www.bol.com/nl/p/-/6156811564584",
        ean: "6156811564584",
        label: "45 x 30 cm",
        price: 49.99,
        specs: {"Afmetingen": "45 x 30 cm", "Geschikt voor": "katten", "Bevestiging": "twee haken over de radiator, zonder boren", "Past op radiator of bedrand van": "6 tot 8 cm dik", "Materiaal hoes": "pluche", "Materiaal frame": "metaal", "Kleur": "wit", "Hoes afneembaar": "ja", "Wassen": "hoes wasbaar op 30 graden", "Opvouwbaar": "ja"},
        image: "/assets/products/radiatorhangmat-kat/img_1.jpg",
        images: [
          "/assets/products/radiatorhangmat-kat/img_1.jpg",
          "/assets/products/radiatorhangmat-kat/img_2.jpg",
          "/assets/products/radiatorhangmat-kat/img_3.jpg",
          "/assets/products/radiatorhangmat-kat/img_4.jpg",
          "/assets/products/radiatorhangmat-kat/img_5.jpg",
          "/assets/products/radiatorhangmat-kat/img_6.jpg",
          "/assets/products/radiatorhangmat-kat/img_7.jpg",
          "/assets/products/radiatorhangmat-kat/img_8.jpg",
          "/assets/products/radiatorhangmat-kat/img_9.jpg",
          "/assets/products/radiatorhangmat-kat/img_10.jpg",
          "/assets/products/radiatorhangmat-kat/img_11.jpg",
        ],
        imageAlts: [
          "Kat ligt in de witte radiatorhangmat aan een antracietkleurige radiator",
          "De kenmerken van de radiatorhangmat op een rij",
          "Kat in de hangmat bij het raam op een winterse dag",
          "De afmetingen van de hangmat: 45 bij 30 cm",
          "Het zachte pluche en het metalen frame van dichtbij",
          "De haken hangen over de radiator, er hoeft niet geboord te worden",
          "Dezelfde hangmat aan een bedrand, met kat erin",
          "De hoes gaat van het frame af en kan in de wasmachine",
          "De hangmat opgevouwen en plat opgeborgen",
          "Close-up van het zachte pluche",
          "Kat in de hangmat aan een witte radiator",
        ],
      },
    ],
  },
  {
    slug: "radiatorhangmat-hond",
    name: "Radiatorhangmat Kleine Hond",
    category: "dog-beds",
    description: "Een hangmat die je over de radiator haakt, zodat kleine honden op de warmste plek van de kamer ligt zonder dat je er een verwarming voor hoeft aan te zetten. Het frame van metaal houdt de mat strak, de hoes van zacht pluche ligt er los overheen en kan er voor de was zo af. Je hangt hem op zonder boren: de twee haken gaan over de bovenrand van de radiator heen, met een dopje eroverheen dat de lak beschermt. Werkt net zo goed aan de rand van een bed of een stevige plank. Gebruik je hem niet, dan vouw je het frame plat en schuif je hem weg.",
    shortDescription: "Hangmat van 45 bij 30 cm die zonder boren over de radiator haakt, met een afneembare, wasbare pluchehoes. Voor kleine honden.",
    features: [
      "Hangt zonder boren: de haken gaan over de bovenrand van de radiator, met een beschermdopje tegen krassen.",
      "Past op een radiator of bedrand van 6 tot 8 cm dik - meet even op voordat je bestelt.",
      "Zacht pluche op een stevig metalen frame.",
      "De hoes gaat eraf en kan in de wasmachine.",
      "Vouwt plat op als je hem even niet gebruikt.",
      "Afmetingen 45 bij 30 cm.",
    ],
    badge: 'new',
    sections: [
      {
        title: "Past hij bij jou aan de radiator?",
        body: "De haken zijn gemaakt voor een radiator of bedrand van 6 tot 8 cm dik. Pak even een liniaal en meet de dikte van je radiator van voor naar achter. Zit je daarboven of daaronder, dan sluiten de haken niet goed aan en hangt de mat scheef. Een plank of een stevige bedrand van dezelfde dikte werkt net zo goed.",
      },
      {
        title: "Schoonmaken",
        body: "Haal de hoes van het frame en was hem op 30 graden. Het frame veeg je af met een vochtige doek.",
      },
    ],
    included: ["1x hangmat met metalen frame.", "1x afneembare pluchehoes.", "2x haak met beschermdopje."],
    variants: [
      {
        id: "radiatorhangmat-hond",
        bolUrl: "https://www.bol.com/nl/p/-/6156811589556",
        ean: "6156811589556",
        label: "45 x 30 cm",
        price: 49.99,
        specs: {"Afmetingen": "45 x 30 cm", "Geschikt voor": "kleine honden", "Bevestiging": "twee haken over de radiator, zonder boren", "Past op radiator of bedrand van": "6 tot 8 cm dik", "Materiaal hoes": "pluche", "Materiaal frame": "metaal", "Kleur": "wit", "Hoes afneembaar": "ja", "Wassen": "hoes wasbaar op 30 graden", "Opvouwbaar": "ja"},
        image: "/assets/products/radiatorhangmat-hond/img_1.jpg",
        images: [
          "/assets/products/radiatorhangmat-hond/img_1.jpg",
          "/assets/products/radiatorhangmat-hond/img_2.jpg",
          "/assets/products/radiatorhangmat-hond/img_3.jpg",
          "/assets/products/radiatorhangmat-hond/img_4.jpg",
          "/assets/products/radiatorhangmat-hond/img_5.jpg",
          "/assets/products/radiatorhangmat-hond/img_6.jpg",
          "/assets/products/radiatorhangmat-hond/img_7.jpg",
          "/assets/products/radiatorhangmat-hond/img_8.jpg",
          "/assets/products/radiatorhangmat-hond/img_9.jpg",
          "/assets/products/radiatorhangmat-hond/img_10.jpg",
          "/assets/products/radiatorhangmat-hond/img_11.jpg",
        ],
        imageAlts: [
          "Kleine hond ligt in de witte radiatorhangmat aan een antracietkleurige radiator",
          "De kenmerken van de radiatorhangmat op een rij",
          "Kleine hond in de hangmat bij het raam op een winterse dag",
          "De afmetingen van de hangmat: 45 bij 30 cm",
          "Het zachte pluche en het metalen frame van dichtbij",
          "De haken hangen over de radiator, er hoeft niet geboord te worden",
          "Dezelfde hangmat aan een bedrand, met kleine hond erin",
          "De hoes gaat van het frame af en kan in de wasmachine",
          "De hangmat opgevouwen en plat opgeborgen",
          "Close-up van het zachte pluche",
          "Kleine hond in de hangmat aan een witte radiator",
        ],
      },
    ],
  },
  {
    slug: "zelfverwarmende-mat-kat",
    name: "Zelfverwarmende Mat voor Katten",
    category: "cat-play",
    description: "Een mat die warm wordt van katten zelf. Onder de zachte teddy bovenlaag zit een warmtereflecterende folie die de lichaamswarmte terugkaatst in plaats van hem in de vloer te laten weglopen, met daaronder een isolerende vulling. Er komt dus geen stroom aan te pas: geen snoer, geen stekker, en je kunt hem overal neerleggen. De onderkant is antislip, zodat de mat blijft liggen waar je hem legt, ook op een gladde vloer. De hoes ritst eraf en kan in de wasmachine. Leg hem in de mand, op de bank, in de vensterbank of in de auto. Verkrijgbaar in twee maten.",
    shortDescription: "Zelfverwarmende mat zonder stroom, met warmtereflecterende folie, antislip onderkant en afritsbare hoes. Voor katten, in twee maten.",
    features: [
      "Verwarmt zonder stroom: de folie kaatst de lichaamswarmte van je huisdier terug.",
      "Vier lagen: zachte teddy bovenlaag, warmtereflecterende folie, isolerende vulling en een antislip onderkant.",
      "Geen snoer en geen stekker, dus overal neer te leggen.",
      "Antislip onderkant: blijft liggen, ook op een gladde vloer.",
      "Hoes gaat er met de rits af en kan in de wasmachine.",
      "Twee maten: 50 bij 40 cm en 70 bij 50 cm.",
    ],
    badge: 'new',
    sections: [
      {
        title: "Hoe werkt het zonder stroom?",
        body: "De mat maakt zelf geen warmte. Onder de teddy laag zit een folie die de warmte die je huisdier afgeeft terugkaatst, en een isolerende vulling die voorkomt dat die warmte in de koude vloer verdwijnt. Het duurt daardoor een paar minuten voordat de mat aanvoelt als warm: hij komt op temperatuur zodra je dier erop ligt.",
      },
      {
        title: "Schoonmaken",
        body: "Rits de hoes los en was hem op 30 graden. Laat hem aan de lucht drogen en schuif de vulling er daarna weer in.",
      },
    ],
    included: ["1x zelfverwarmende mat met afritsbare hoes."],
    variants: [
      {
        id: "zelfverwarmende-mat-kat-50x40",
        bolUrl: "https://www.bol.com/nl/p/-/6156811261261",
        ean: "6156811261261",
        label: "S",
        price: 34.99,
        specs: {"Afmetingen": "50 x 40 cm", "Geschikt voor": "katten", "Werking": "reflecteert de lichaamswarmte van je huisdier terug", "Stroom nodig": "nee", "Opbouw": "teddy bovenlaag, warmtereflecterende folie, isolerende vulling, antislip onderkant", "Onderkant": "antislip", "Hoes afneembaar": "ja, met rits", "Wassen": "hoes wasbaar op 30 graden", "Kleur": "grijs"},
        image: "/assets/products/zelfverwarmende-mat-kat-50x40/img_1.jpg",
        images: [
          "/assets/products/zelfverwarmende-mat-kat-50x40/img_1.jpg",
          "/assets/products/zelfverwarmende-mat-kat-50x40/img_2.jpg",
          "/assets/products/zelfverwarmende-mat-kat-50x40/img_3.jpg",
          "/assets/products/zelfverwarmende-mat-kat-50x40/img_4.jpg",
          "/assets/products/zelfverwarmende-mat-kat-50x40/img_5.jpg",
          "/assets/products/zelfverwarmende-mat-kat-50x40/img_6.jpg",
          "/assets/products/zelfverwarmende-mat-kat-50x40/img_7.jpg",
        ],
        imageAlts: [
          "Kat ligt opgerold op de zelfverwarmende mat",
          "De afmetingen van de mat: 50 x 40 cm",
          "De vier lagen: teddy bovenlaag, warmtereflecterende folie, isolerende vulling en antislip onderkant",
          "Kat op de mat in een warme woonkamer",
          "De antislip onderkant houdt de mat op zijn plek",
          "De hoes gaat er met de rits af en kan in de wasmachine",
          "De mat als kussen in een mand",
        ],
      },
      {
        id: "zelfverwarmende-mat-kat-70x50",
        bolUrl: "https://www.bol.com/nl/p/-/6156811388302",
        ean: "6156811388302",
        label: "M",
        price: 39.99,
        specs: {"Afmetingen": "70 x 50 cm", "Geschikt voor": "ook grote katten", "Werking": "reflecteert de lichaamswarmte van je huisdier terug", "Stroom nodig": "nee", "Opbouw": "teddy bovenlaag, warmtereflecterende folie, isolerende vulling, antislip onderkant", "Onderkant": "antislip", "Hoes afneembaar": "ja, met rits", "Wassen": "hoes wasbaar op 30 graden", "Kleur": "grijs"},
        image: "/assets/products/zelfverwarmende-mat-kat-70x50/img_1.jpg",
        images: [
          "/assets/products/zelfverwarmende-mat-kat-70x50/img_1.jpg",
          "/assets/products/zelfverwarmende-mat-kat-70x50/img_2.jpg",
          "/assets/products/zelfverwarmende-mat-kat-70x50/img_3.jpg",
          "/assets/products/zelfverwarmende-mat-kat-70x50/img_4.jpg",
          "/assets/products/zelfverwarmende-mat-kat-70x50/img_5.jpg",
          "/assets/products/zelfverwarmende-mat-kat-70x50/img_6.jpg",
          "/assets/products/zelfverwarmende-mat-kat-70x50/img_7.jpg",
        ],
        imageAlts: [
          "Kat ligt opgerold op de zelfverwarmende mat",
          "De afmetingen van de mat: 70 x 50 cm",
          "De vier lagen: teddy bovenlaag, warmtereflecterende folie, isolerende vulling en antislip onderkant",
          "Kat op de mat in een warme woonkamer",
          "De antislip onderkant houdt de mat op zijn plek",
          "De hoes gaat er met de rits af en kan in de wasmachine",
          "De mat als kussen in een mand",
        ],
      },
    ],
  },
  {
    slug: "zelfverwarmende-mat-hond",
    name: "Zelfverwarmende Mat voor Honden",
    category: "dog-beds",
    description: "Een mat die warm wordt van honden zelf. Onder de zachte teddy bovenlaag zit een warmtereflecterende folie die de lichaamswarmte terugkaatst in plaats van hem in de vloer te laten weglopen, met daaronder een isolerende vulling. Er komt dus geen stroom aan te pas: geen snoer, geen stekker, en je kunt hem overal neerleggen. De onderkant is antislip, zodat de mat blijft liggen waar je hem legt, ook op een gladde vloer. De hoes ritst eraf en kan in de wasmachine. Leg hem in de mand, op de bank, in de vensterbank of in de auto. Verkrijgbaar in twee maten.",
    shortDescription: "Zelfverwarmende mat zonder stroom, met warmtereflecterende folie, antislip onderkant en afritsbare hoes. Voor honden, in twee maten.",
    features: [
      "Verwarmt zonder stroom: de folie kaatst de lichaamswarmte van je huisdier terug.",
      "Vier lagen: zachte teddy bovenlaag, warmtereflecterende folie, isolerende vulling en een antislip onderkant.",
      "Geen snoer en geen stekker, dus overal neer te leggen.",
      "Antislip onderkant: blijft liggen, ook op een gladde vloer.",
      "Hoes gaat er met de rits af en kan in de wasmachine.",
      "Twee maten: 50 bij 40 cm en 70 bij 50 cm.",
    ],
    badge: 'new',
    sections: [
      {
        title: "Hoe werkt het zonder stroom?",
        body: "De mat maakt zelf geen warmte. Onder de teddy laag zit een folie die de warmte die je huisdier afgeeft terugkaatst, en een isolerende vulling die voorkomt dat die warmte in de koude vloer verdwijnt. Het duurt daardoor een paar minuten voordat de mat aanvoelt als warm: hij komt op temperatuur zodra je dier erop ligt.",
      },
      {
        title: "Schoonmaken",
        body: "Rits de hoes los en was hem op 30 graden. Laat hem aan de lucht drogen en schuif de vulling er daarna weer in.",
      },
    ],
    included: ["1x zelfverwarmende mat met afritsbare hoes."],
    variants: [
      {
        id: "zelfverwarmende-mat-hond-50x40",
        bolUrl: "https://www.bol.com/nl/p/-/6156811512516",
        ean: "6156811512516",
        label: "S",
        price: 34.99,
        specs: {"Afmetingen": "50 x 40 cm", "Geschikt voor": "kleine honden", "Werking": "reflecteert de lichaamswarmte van je huisdier terug", "Stroom nodig": "nee", "Opbouw": "teddy bovenlaag, warmtereflecterende folie, isolerende vulling, antislip onderkant", "Onderkant": "antislip", "Hoes afneembaar": "ja, met rits", "Wassen": "hoes wasbaar op 30 graden", "Kleur": "grijs"},
        image: "/assets/products/zelfverwarmende-mat-hond-50x40/img_1.jpg",
        images: [
          "/assets/products/zelfverwarmende-mat-hond-50x40/img_1.jpg",
          "/assets/products/zelfverwarmende-mat-hond-50x40/img_2.jpg",
          "/assets/products/zelfverwarmende-mat-hond-50x40/img_3.jpg",
          "/assets/products/zelfverwarmende-mat-hond-50x40/img_4.jpg",
          "/assets/products/zelfverwarmende-mat-hond-50x40/img_5.jpg",
          "/assets/products/zelfverwarmende-mat-hond-50x40/img_6.jpg",
          "/assets/products/zelfverwarmende-mat-hond-50x40/img_7.jpg",
        ],
        imageAlts: [
          "Hond ligt opgerold op de zelfverwarmende mat",
          "De afmetingen van de mat: 50 x 40 cm",
          "De vier lagen: teddy bovenlaag, warmtereflecterende folie, isolerende vulling en antislip onderkant",
          "Hond op de mat in een warme woonkamer",
          "De antislip onderkant houdt de mat op zijn plek",
          "De hoes gaat er met de rits af en kan in de wasmachine",
          "De mat als kussen in een mand",
        ],
      },
      {
        id: "zelfverwarmende-mat-hond-70x50",
        bolUrl: "https://www.bol.com/nl/p/-/6156811526568",
        ean: "6156811526568",
        label: "M",
        price: 39.99,
        specs: {"Afmetingen": "70 x 50 cm", "Geschikt voor": "kleine tot middelgrote honden", "Werking": "reflecteert de lichaamswarmte van je huisdier terug", "Stroom nodig": "nee", "Opbouw": "teddy bovenlaag, warmtereflecterende folie, isolerende vulling, antislip onderkant", "Onderkant": "antislip", "Hoes afneembaar": "ja, met rits", "Wassen": "hoes wasbaar op 30 graden", "Kleur": "grijs"},
        image: "/assets/products/zelfverwarmende-mat-hond-70x50/img_1.jpg",
        images: [
          "/assets/products/zelfverwarmende-mat-hond-70x50/img_1.jpg",
          "/assets/products/zelfverwarmende-mat-hond-70x50/img_2.jpg",
          "/assets/products/zelfverwarmende-mat-hond-70x50/img_3.jpg",
          "/assets/products/zelfverwarmende-mat-hond-70x50/img_4.jpg",
          "/assets/products/zelfverwarmende-mat-hond-70x50/img_5.jpg",
          "/assets/products/zelfverwarmende-mat-hond-70x50/img_6.jpg",
          "/assets/products/zelfverwarmende-mat-hond-70x50/img_7.jpg",
        ],
        imageAlts: [
          "Hond ligt opgerold op de zelfverwarmende mat",
          "De afmetingen van de mat: 70 x 50 cm",
          "De vier lagen: teddy bovenlaag, warmtereflecterende folie, isolerende vulling en antislip onderkant",
          "Hond op de mat in een warme woonkamer",
          "De antislip onderkant houdt de mat op zijn plek",
          "De hoes gaat er met de rits af en kan in de wasmachine",
          "De mat als kussen in een mand",
        ],
      },
    ],
  },
  /**
   * Vier pre-orderproducten, november 2026: dezelfde jas met ingebouwd
   * tuig in blauw en roze, voor de hond in vier maten en voor de kat in
   * twee. Ze zijn nu te bestellen en gaan vanaf 4 december de deur uit -
   * zie `shipsFrom` en lib/preorder.ts.
   *
   * Nog geen bol-listing en dus geen bol-id om de varianten naar te
   * vernoemen: de id's en de mappen met foto's volgen hier de slug, net
   * als bij de andere producten zonder listing. De EAN's ontbreken om
   * dezelfde reden; die komen er pas bij de listings.
   *
   * De foto's staan in twee soorten mappen. Per maat verschillen alleen
   * de hoofdfoto, de achterkant en de maattabel; de rest is per kleur
   * hetzelfde en staat één keer in de kleurmap. De nummers lopen over
   * beide mappen door, zodat elk nummer maar één keer bestaat en de
   * volgorde hieronder te lezen blijft. Dat scheelt niet alleen ruimte:
   * wie van maat wisselt, hoeft zo maar drie foto's opnieuw te laden.
   */
  {
    slug: "hondenjas-tuig-blauw",
    color: { group: 'jas-met-tuig-hond', label: 'Blauw', swatch: '#2B59C7' },
    variantTitle: 'Maat',
    name: "Hondenjas met Ingebouwd Tuig – Blauw",
    category: "dog-clothing",
    description: "Met deze warme winterjas heeft je hond geen los tuig of halsband meer nodig: het tuig zit vast aan de jas en je klikt de riem direct aan de twee metalen D-ringen op de rug. De jas is blauw met lichtgrijs. De buitenstof is gewatteerd met een ruitstiksel en waterdicht, zodat regen eraf parelt, en de binnenkant is gevoerd met zachte fleece, met ribboord rond de pootgaten en de achterrand. De hoge kraag houdt de wind uit de nek en zet je met het koord en de twee stoppers strakker of losser. Rond die kraag loopt een brede reflecterende band, en op alle tuigbanden zitten reflecterende stiksels die oplichten in het licht van koplampen en straatverlichting. De rits over de rug betekent dat de jas niet over de kop hoeft. Verkrijgbaar in vier maten, van 25 tot 40 cm ruglengte, voor kleine honden zoals een Chihuahua, Maltezer, Jack Russell of Dwergschnauzer.",
    shortDescription: "Warme blauwe hondenjas met ingebouwd tuig: riem direct aan de 2 D-ringen. Waterdicht, windbestendig, reflecterend en met fleecevoering, in maat XXS t/m M.",
    features: [
      "Ingebouwd tuig: klikgesp midden op de rug, twee metalen D-ringen voor de riem en verstelbare banden voor en achter de voorpoten.",
      "Waterdicht en windbestendig: regen parelt van de gewatteerde buitenstof af en de hoge kraag houdt de wind buiten.",
      "Warme fleecevoering: zacht aan de binnenkant, met ribboord rond de pootgaten en de achterrand.",
      "Reflecterend: een brede band rond de kraag en reflecterende stiksels op alle tuigbanden.",
      "Verstelbare kraag: met het koord en de twee stoppers zet je de kraag strakker of losser.",
      "Rits over de rug: de jas gaat aan en uit zonder dat je hem over de kop hoeft te trekken.",
      "Vier maten: ruglengte 25, 30, 35 en 40 cm.",
    ],
    badge: 'new',
    shipsFrom: '2026-12-04T00:00:00+01:00',
    sections: [
      {
        title: "Zo trek je de jas aan",
        ordered: true,
        items: [
          "Open de gesp en de rits.",
          "Doe de voorpoten van je hond door de pootgaten.",
          "Sluit de rits over de rug en klik de gesp dicht.",
          "Trek de tuigbanden en het kraagkoord op maat en klik de riem aan de D-ringen.",
        ],
      },
      {
        title: "Welke maat past?",
        body: "Meet je hond terwijl hij staat. De borstomvang meet je om het breedste punt van de borstkas, net achter de voorpoten; de halsomvang om de nek, waar de halsband zit; de ruglengte van de nek tot de staartaanzet. De borstomvang is het belangrijkst: twijfel je tussen twee maten, kies dan de grotere. Dit zijn de maten van de jas zelf, en het ras erbij is een voorbeeld en geen maatadvies.",
        items: [
          "XXS: ruglengte 25 cm, borstomvang 42 cm, halsomvang 31 cm - bijvoorbeeld een Chihuahua",
          "XS: ruglengte 30 cm, borstomvang 48 cm, halsomvang 37 cm - bijvoorbeeld een Maltezer",
          "S: ruglengte 35 cm, borstomvang 52 cm, halsomvang 42 cm - bijvoorbeeld een Jack Russell",
          "M: ruglengte 40 cm, borstomvang 58 cm, halsomvang 49 cm - bijvoorbeeld een Dwergschnauzer",
        ],
      },
    ],
    included: ["1x hondenjas met ingebouwd tuig."],
    notIncluded: "De riem; die klik je zelf aan de twee D-ringen.",
    variants: [
      {
        id: "hondenjas-tuig-blauw-xxs",
        label: "XXS",
        price: 44.99,
        specs: { "Ruglengte jas": "25 cm", "Borstomvang jas": "42 cm", "Halsomvang jas": "31 cm", "Rasvoorbeeld": "Chihuahua", "Kleur": "blauw met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/hondenjas-tuig-blauw-xxs/img_1.jpg",
        images: [
          "/assets/products/hondenjas-tuig-blauw-xxs/img_1.jpg",
          "/assets/products/hondenjas-tuig-blauw-xxs/img_2.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_3.jpg",
          "/assets/products/hondenjas-tuig-blauw-xxs/img_4.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_5.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_6.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_7.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_8.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_9.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_10.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_11.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_12.jpg",
        ],
        imageAlts: [
          "Chihuahua met de blauwe hondenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde Chihuahua van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met de vier maten van de jas; maat XXS is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "Detail van de hoge kraag met het verstelkoord en de reflecterende band",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af tijdens een wandeling in de regen",
          "Hond met de jas aan in de wind op het strand",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "De vier maten naast elkaar, van 25 tot 40 cm ruglengte",
        ],
      },
      {
        id: "hondenjas-tuig-blauw-xs",
        label: "XS",
        price: 47.50,
        specs: { "Ruglengte jas": "30 cm", "Borstomvang jas": "48 cm", "Halsomvang jas": "37 cm", "Rasvoorbeeld": "Maltezer", "Kleur": "blauw met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/hondenjas-tuig-blauw-xs/img_1.jpg",
        images: [
          "/assets/products/hondenjas-tuig-blauw-xs/img_1.jpg",
          "/assets/products/hondenjas-tuig-blauw-xs/img_2.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_3.jpg",
          "/assets/products/hondenjas-tuig-blauw-xs/img_4.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_5.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_6.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_7.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_8.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_9.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_10.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_11.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_12.jpg",
        ],
        imageAlts: [
          "Maltezer met de blauwe hondenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde Maltezer van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met de vier maten van de jas; maat XS is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "Detail van de hoge kraag met het verstelkoord en de reflecterende band",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af tijdens een wandeling in de regen",
          "Hond met de jas aan in de wind op het strand",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "De vier maten naast elkaar, van 25 tot 40 cm ruglengte",
        ],
      },
      {
        id: "hondenjas-tuig-blauw-s",
        label: "S",
        price: 49.99,
        specs: { "Ruglengte jas": "35 cm", "Borstomvang jas": "52 cm", "Halsomvang jas": "42 cm", "Rasvoorbeeld": "Jack Russell", "Kleur": "blauw met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/hondenjas-tuig-blauw-s/img_1.jpg",
        images: [
          "/assets/products/hondenjas-tuig-blauw-s/img_1.jpg",
          "/assets/products/hondenjas-tuig-blauw-s/img_2.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_3.jpg",
          "/assets/products/hondenjas-tuig-blauw-s/img_4.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_5.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_6.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_7.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_8.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_9.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_10.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_11.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_12.jpg",
        ],
        imageAlts: [
          "Jack Russell met de blauwe hondenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde Jack Russell van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met de vier maten van de jas; maat S is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "Detail van de hoge kraag met het verstelkoord en de reflecterende band",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af tijdens een wandeling in de regen",
          "Hond met de jas aan in de wind op het strand",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "De vier maten naast elkaar, van 25 tot 40 cm ruglengte",
        ],
      },
      {
        id: "hondenjas-tuig-blauw-m",
        label: "M",
        price: 52.50,
        specs: { "Ruglengte jas": "40 cm", "Borstomvang jas": "58 cm", "Halsomvang jas": "49 cm", "Rasvoorbeeld": "Dwergschnauzer", "Kleur": "blauw met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/hondenjas-tuig-blauw-m/img_1.jpg",
        images: [
          "/assets/products/hondenjas-tuig-blauw-m/img_1.jpg",
          "/assets/products/hondenjas-tuig-blauw-m/img_2.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_3.jpg",
          "/assets/products/hondenjas-tuig-blauw-m/img_4.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_5.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_6.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_7.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_8.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_9.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_10.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_11.jpg",
          "/assets/products/hondenjas-tuig-blauw/img_12.jpg",
        ],
        imageAlts: [
          "Dwergschnauzer met de blauwe hondenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde Dwergschnauzer van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met de vier maten van de jas; maat M is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "Detail van de hoge kraag met het verstelkoord en de reflecterende band",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af tijdens een wandeling in de regen",
          "Hond met de jas aan in de wind op het strand",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "De vier maten naast elkaar, van 25 tot 40 cm ruglengte",
        ],
      },
    ],
  },
  {
    slug: "hondenjas-tuig-roze",
    color: { group: 'jas-met-tuig-hond', label: 'Roze', swatch: '#F43967' },
    variantTitle: 'Maat',
    name: "Hondenjas met Ingebouwd Tuig – Roze",
    category: "dog-clothing",
    description: "Met deze warme winterjas heeft je hond geen los tuig of halsband meer nodig: het tuig zit vast aan de jas en je klikt de riem direct aan de twee metalen D-ringen op de rug. De jas is roze met lichtgrijs. De buitenstof is gewatteerd met een ruitstiksel en waterdicht, zodat regen eraf parelt, en de binnenkant is gevoerd met zachte fleece, met ribboord rond de pootgaten en de achterrand. De hoge kraag houdt de wind uit de nek en zet je met het koord en de twee stoppers strakker of losser. Rond die kraag loopt een brede reflecterende band, en op alle tuigbanden zitten reflecterende stiksels die oplichten in het licht van koplampen en straatverlichting. De rits over de rug betekent dat de jas niet over de kop hoeft. Verkrijgbaar in vier maten, van 25 tot 40 cm ruglengte, voor kleine honden zoals een Chihuahua, Maltezer, Jack Russell of Dwergschnauzer.",
    shortDescription: "Warme roze hondenjas met ingebouwd tuig: riem direct aan de 2 D-ringen. Waterdicht, windbestendig, reflecterend en met fleecevoering, in maat XXS t/m M.",
    features: [
      "Ingebouwd tuig: klikgesp midden op de rug, twee metalen D-ringen voor de riem en verstelbare banden voor en achter de voorpoten.",
      "Waterdicht en windbestendig: regen parelt van de gewatteerde buitenstof af en de hoge kraag houdt de wind buiten.",
      "Warme fleecevoering: zacht aan de binnenkant, met ribboord rond de pootgaten en de achterrand.",
      "Reflecterend: een brede band rond de kraag en reflecterende stiksels op alle tuigbanden.",
      "Verstelbare kraag: met het koord en de twee stoppers zet je de kraag strakker of losser.",
      "Rits over de rug: de jas gaat aan en uit zonder dat je hem over de kop hoeft te trekken.",
      "Vier maten: ruglengte 25, 30, 35 en 40 cm.",
    ],
    badge: 'new',
    shipsFrom: '2026-12-04T00:00:00+01:00',
    sections: [
      {
        title: "Zo trek je de jas aan",
        ordered: true,
        items: [
          "Open de gesp en de rits.",
          "Doe de voorpoten van je hond door de pootgaten.",
          "Sluit de rits over de rug en klik de gesp dicht.",
          "Trek de tuigbanden en het kraagkoord op maat en klik de riem aan de D-ringen.",
        ],
      },
      {
        title: "Welke maat past?",
        body: "Meet je hond terwijl hij staat. De borstomvang meet je om het breedste punt van de borstkas, net achter de voorpoten; de halsomvang om de nek, waar de halsband zit; de ruglengte van de nek tot de staartaanzet. De borstomvang is het belangrijkst: twijfel je tussen twee maten, kies dan de grotere. Dit zijn de maten van de jas zelf, en het ras erbij is een voorbeeld en geen maatadvies.",
        items: [
          "XXS: ruglengte 25 cm, borstomvang 42 cm, halsomvang 31 cm - bijvoorbeeld een Chihuahua",
          "XS: ruglengte 30 cm, borstomvang 48 cm, halsomvang 37 cm - bijvoorbeeld een Maltezer",
          "S: ruglengte 35 cm, borstomvang 52 cm, halsomvang 42 cm - bijvoorbeeld een Jack Russell",
          "M: ruglengte 40 cm, borstomvang 58 cm, halsomvang 49 cm - bijvoorbeeld een Dwergschnauzer",
        ],
      },
    ],
    included: ["1x hondenjas met ingebouwd tuig."],
    notIncluded: "De riem; die klik je zelf aan de twee D-ringen.",
    variants: [
      {
        id: "hondenjas-tuig-roze-xxs",
        label: "XXS",
        price: 44.99,
        specs: { "Ruglengte jas": "25 cm", "Borstomvang jas": "42 cm", "Halsomvang jas": "31 cm", "Rasvoorbeeld": "Chihuahua", "Kleur": "roze met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/hondenjas-tuig-roze-xxs/img_1.jpg",
        images: [
          "/assets/products/hondenjas-tuig-roze-xxs/img_1.jpg",
          "/assets/products/hondenjas-tuig-roze-xxs/img_2.jpg",
          "/assets/products/hondenjas-tuig-roze/img_3.jpg",
          "/assets/products/hondenjas-tuig-roze-xxs/img_4.jpg",
          "/assets/products/hondenjas-tuig-roze/img_5.jpg",
          "/assets/products/hondenjas-tuig-roze/img_6.jpg",
          "/assets/products/hondenjas-tuig-roze/img_7.jpg",
          "/assets/products/hondenjas-tuig-roze/img_8.jpg",
          "/assets/products/hondenjas-tuig-roze/img_9.jpg",
          "/assets/products/hondenjas-tuig-roze/img_10.jpg",
          "/assets/products/hondenjas-tuig-roze/img_11.jpg",
        ],
        imageAlts: [
          "Chihuahua met de roze hondenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde Chihuahua van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met de vier maten van de jas; maat XXS is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af tijdens een wandeling in de regen",
          "Hond met de jas aan in de wind op het strand",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "De vier maten naast elkaar, van 25 tot 40 cm ruglengte",
        ],
      },
      {
        id: "hondenjas-tuig-roze-xs",
        label: "XS",
        price: 47.50,
        specs: { "Ruglengte jas": "30 cm", "Borstomvang jas": "48 cm", "Halsomvang jas": "37 cm", "Rasvoorbeeld": "Maltezer", "Kleur": "roze met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/hondenjas-tuig-roze-xs/img_1.jpg",
        images: [
          "/assets/products/hondenjas-tuig-roze-xs/img_1.jpg",
          "/assets/products/hondenjas-tuig-roze-xs/img_2.jpg",
          "/assets/products/hondenjas-tuig-roze/img_3.jpg",
          "/assets/products/hondenjas-tuig-roze-xs/img_4.jpg",
          "/assets/products/hondenjas-tuig-roze/img_5.jpg",
          "/assets/products/hondenjas-tuig-roze/img_6.jpg",
          "/assets/products/hondenjas-tuig-roze/img_7.jpg",
          "/assets/products/hondenjas-tuig-roze/img_8.jpg",
          "/assets/products/hondenjas-tuig-roze/img_9.jpg",
          "/assets/products/hondenjas-tuig-roze/img_10.jpg",
          "/assets/products/hondenjas-tuig-roze/img_11.jpg",
        ],
        imageAlts: [
          "Maltezer met de roze hondenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde Maltezer van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met de vier maten van de jas; maat XS is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af tijdens een wandeling in de regen",
          "Hond met de jas aan in de wind op het strand",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "De vier maten naast elkaar, van 25 tot 40 cm ruglengte",
        ],
      },
      {
        id: "hondenjas-tuig-roze-s",
        label: "S",
        price: 49.99,
        specs: { "Ruglengte jas": "35 cm", "Borstomvang jas": "52 cm", "Halsomvang jas": "42 cm", "Rasvoorbeeld": "Jack Russell", "Kleur": "roze met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/hondenjas-tuig-roze-s/img_1.jpg",
        images: [
          "/assets/products/hondenjas-tuig-roze-s/img_1.jpg",
          "/assets/products/hondenjas-tuig-roze-s/img_2.jpg",
          "/assets/products/hondenjas-tuig-roze/img_3.jpg",
          "/assets/products/hondenjas-tuig-roze-s/img_4.jpg",
          "/assets/products/hondenjas-tuig-roze/img_5.jpg",
          "/assets/products/hondenjas-tuig-roze/img_6.jpg",
          "/assets/products/hondenjas-tuig-roze/img_7.jpg",
          "/assets/products/hondenjas-tuig-roze/img_8.jpg",
          "/assets/products/hondenjas-tuig-roze/img_9.jpg",
          "/assets/products/hondenjas-tuig-roze/img_10.jpg",
          "/assets/products/hondenjas-tuig-roze/img_11.jpg",
        ],
        imageAlts: [
          "Jack Russell met de roze hondenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde Jack Russell van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met de vier maten van de jas; maat S is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af tijdens een wandeling in de regen",
          "Hond met de jas aan in de wind op het strand",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "De vier maten naast elkaar, van 25 tot 40 cm ruglengte",
        ],
      },
      {
        id: "hondenjas-tuig-roze-m",
        label: "M",
        price: 52.50,
        specs: { "Ruglengte jas": "40 cm", "Borstomvang jas": "58 cm", "Halsomvang jas": "49 cm", "Rasvoorbeeld": "Dwergschnauzer", "Kleur": "roze met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/hondenjas-tuig-roze-m/img_1.jpg",
        images: [
          "/assets/products/hondenjas-tuig-roze-m/img_1.jpg",
          "/assets/products/hondenjas-tuig-roze-m/img_2.jpg",
          "/assets/products/hondenjas-tuig-roze/img_3.jpg",
          "/assets/products/hondenjas-tuig-roze-m/img_4.jpg",
          "/assets/products/hondenjas-tuig-roze/img_5.jpg",
          "/assets/products/hondenjas-tuig-roze/img_6.jpg",
          "/assets/products/hondenjas-tuig-roze/img_7.jpg",
          "/assets/products/hondenjas-tuig-roze/img_8.jpg",
          "/assets/products/hondenjas-tuig-roze/img_9.jpg",
          "/assets/products/hondenjas-tuig-roze/img_10.jpg",
          "/assets/products/hondenjas-tuig-roze/img_11.jpg",
        ],
        imageAlts: [
          "Dwergschnauzer met de roze hondenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde Dwergschnauzer van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met de vier maten van de jas; maat M is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af tijdens een wandeling in de regen",
          "Hond met de jas aan in de wind op het strand",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "De vier maten naast elkaar, van 25 tot 40 cm ruglengte",
        ],
      },
    ],
  },
  {
    slug: "kattenjas-tuig-blauw",
    color: { group: 'jas-met-tuig-kat', label: 'Blauw', swatch: '#2B59C7' },
    variantTitle: 'Maat',
    name: "Kattenjas met Ingebouwd Tuig – Blauw",
    category: "cat-clothing",
    description: "Dezelfde jas als de hondenversie, maar dan in de twee kleinste maten en op de kat gezet. Je kat heeft er geen los kattentuig meer bij nodig: het tuig zit vast aan de jas en je klikt de riem direct aan de twee metalen D-ringen op de rug. De jas is blauw met lichtgrijs, met een gewatteerde, waterdichte buitenstof en een zachte fleecevoering, en is daarmee extra fijn voor katten die het snel koud hebben, zoals naaktkatten, kortharige en oudere katten. De hoge kraag trek je met het koord en de twee stoppers strakker om de nek, en rond die kraag loopt een brede reflecterende band, net als de reflecterende stiksels op de tuigbanden. De rits over de rug betekent dat de jas niet over de kop hoeft. Verkrijgbaar in maat S met een ruglengte van 25 cm en maat M met 30 cm.",
    shortDescription: "Warme blauwe kattenjas met ingebouwd tuig: riem direct aan de 2 D-ringen. Waterdicht, windbestendig, reflecterend en met fleecevoering, in maat S en M.",
    features: [
      "Ingebouwd tuig: klikgesp midden op de rug, twee metalen D-ringen voor de riem en verstelbare banden voor en achter de voorpoten.",
      "Waterdicht en windbestendig: regen parelt van de gewatteerde buitenstof af en de hoge kraag houdt de wind buiten.",
      "Warme fleecevoering: zacht aan de binnenkant, met ribboord rond de pootgaten en de achterrand.",
      "Reflecterend: een brede band rond de kraag en reflecterende stiksels op alle tuigbanden.",
      "Verstelbare kraag: met het koord en de twee stoppers trek je de kraag strakker om de nek.",
      "Rits over de rug: de jas gaat aan en uit zonder dat je hem over de kop hoeft te trekken.",
      "Twee maten: ruglengte 25 cm (S) en 30 cm (M).",
    ],
    badge: 'new',
    shipsFrom: '2026-12-04T00:00:00+01:00',
    sections: [
      {
        title: "Zo trek je de jas aan",
        ordered: true,
        items: [
          "Open de gesp en de rits.",
          "Doe de voorpoten van je kat door de pootgaten.",
          "Sluit de rits over de rug en klik de gesp dicht.",
          "Trek de tuigbanden en het kraagkoord aan tot er nog net twee vingers tussen de banden en je kat passen, en klik dan de riem aan de D-ringen.",
        ],
      },
      {
        title: "Welke maat past?",
        body: "Meet je kat terwijl hij staat. De borstomvang meet je om het breedste punt van de borstkas, net achter de voorpoten; de halsomvang om de nek, waar de halsband zit; de ruglengte van de nek tot de staartaanzet. Kies op borstomvang: de jas hoort rond de borst een paar centimeter ruimer te zijn dan je kat. De kraag is bij de meeste katten wijder dan de nek; met het koord trek je hem strakker.",
        items: [
          "S: ruglengte 25 cm, borstomvang 42 cm, halsomvang 31 cm - bijvoorbeeld een Sphynx of Europese Korthaar",
          "M: ruglengte 30 cm, borstomvang 48 cm, halsomvang 37 cm - bijvoorbeeld een grote Britse Korthaar of Maine Coon",
        ],
      },
    ],
    included: ["1x kattenjas met ingebouwd tuig."],
    notIncluded: "De riem; die klik je zelf aan de twee D-ringen.",
    safetyNote: "Een kat kan zich uit een te los tuig wurmen. Controleer voor elke wandeling of de banden goed aansluiten, en laat je kat de jas eerst een paar keer binnen dragen zodat hij eraan went voordat jullie naar buiten gaan.",
    variants: [
      {
        id: "kattenjas-tuig-blauw-s",
        label: "S (25 cm)",
        price: 44.99,
        specs: { "Ruglengte jas": "25 cm", "Borstomvang jas": "42 cm", "Halsomvang jas": "31 cm", "Voorbeeld": "Sphynx of Europese Korthaar", "Kleur": "blauw met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/kattenjas-tuig-blauw-s/img_1.jpg",
        images: [
          "/assets/products/kattenjas-tuig-blauw-s/img_1.jpg",
          "/assets/products/kattenjas-tuig-blauw-s/img_2.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_3.jpg",
          "/assets/products/kattenjas-tuig-blauw-s/img_4.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_5.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_6.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_7.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_8.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_9.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_10.jpg",
        ],
        imageAlts: [
          "Naaktkat met de blauwe kattenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde kat van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met maat S en M van de jas; maat S is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "Maat S en M naast elkaar, met een ruglengte van 25 en 30 cm",
        ],
      },
      {
        id: "kattenjas-tuig-blauw-m",
        label: "M (30 cm)",
        price: 47.50,
        specs: { "Ruglengte jas": "30 cm", "Borstomvang jas": "48 cm", "Halsomvang jas": "37 cm", "Voorbeeld": "grote Britse Korthaar of Maine Coon", "Kleur": "blauw met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/kattenjas-tuig-blauw-m/img_1.jpg",
        images: [
          "/assets/products/kattenjas-tuig-blauw-m/img_1.jpg",
          "/assets/products/kattenjas-tuig-blauw-m/img_2.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_3.jpg",
          "/assets/products/kattenjas-tuig-blauw-m/img_4.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_5.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_6.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_7.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_8.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_9.jpg",
          "/assets/products/kattenjas-tuig-blauw/img_10.jpg",
        ],
        imageAlts: [
          "Britse Korthaar met de blauwe kattenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde kat van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met maat S en M van de jas; maat M is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "Maat S en M naast elkaar, met een ruglengte van 25 en 30 cm",
        ],
      },
    ],
  },
  {
    slug: "kattenjas-tuig-roze",
    color: { group: 'jas-met-tuig-kat', label: 'Roze', swatch: '#F43967' },
    variantTitle: 'Maat',
    name: "Kattenjas met Ingebouwd Tuig – Roze",
    category: "cat-clothing",
    description: "Dezelfde jas als de hondenversie, maar dan in de twee kleinste maten en op de kat gezet. Je kat heeft er geen los kattentuig meer bij nodig: het tuig zit vast aan de jas en je klikt de riem direct aan de twee metalen D-ringen op de rug. De jas is roze met lichtgrijs, met een gewatteerde, waterdichte buitenstof en een zachte fleecevoering, en is daarmee extra fijn voor katten die het snel koud hebben, zoals naaktkatten, kortharige en oudere katten. De hoge kraag trek je met het koord en de twee stoppers strakker om de nek, en rond die kraag loopt een brede reflecterende band, net als de reflecterende stiksels op de tuigbanden. De rits over de rug betekent dat de jas niet over de kop hoeft. Verkrijgbaar in maat S met een ruglengte van 25 cm en maat M met 30 cm.",
    shortDescription: "Warme roze kattenjas met ingebouwd tuig: riem direct aan de 2 D-ringen. Waterdicht, windbestendig, reflecterend en met fleecevoering, in maat S en M.",
    features: [
      "Ingebouwd tuig: klikgesp midden op de rug, twee metalen D-ringen voor de riem en verstelbare banden voor en achter de voorpoten.",
      "Waterdicht en windbestendig: regen parelt van de gewatteerde buitenstof af en de hoge kraag houdt de wind buiten.",
      "Warme fleecevoering: zacht aan de binnenkant, met ribboord rond de pootgaten en de achterrand.",
      "Reflecterend: een brede band rond de kraag en reflecterende stiksels op alle tuigbanden.",
      "Verstelbare kraag: met het koord en de twee stoppers trek je de kraag strakker om de nek.",
      "Rits over de rug: de jas gaat aan en uit zonder dat je hem over de kop hoeft te trekken.",
      "Twee maten: ruglengte 25 cm (S) en 30 cm (M).",
    ],
    badge: 'new',
    shipsFrom: '2026-12-04T00:00:00+01:00',
    sections: [
      {
        title: "Zo trek je de jas aan",
        ordered: true,
        items: [
          "Open de gesp en de rits.",
          "Doe de voorpoten van je kat door de pootgaten.",
          "Sluit de rits over de rug en klik de gesp dicht.",
          "Trek de tuigbanden en het kraagkoord aan tot er nog net twee vingers tussen de banden en je kat passen, en klik dan de riem aan de D-ringen.",
        ],
      },
      {
        title: "Welke maat past?",
        body: "Meet je kat terwijl hij staat. De borstomvang meet je om het breedste punt van de borstkas, net achter de voorpoten; de halsomvang om de nek, waar de halsband zit; de ruglengte van de nek tot de staartaanzet. Kies op borstomvang: de jas hoort rond de borst een paar centimeter ruimer te zijn dan je kat. De kraag is bij de meeste katten wijder dan de nek; met het koord trek je hem strakker.",
        items: [
          "S: ruglengte 25 cm, borstomvang 42 cm, halsomvang 31 cm - bijvoorbeeld een Sphynx of Europese Korthaar",
          "M: ruglengte 30 cm, borstomvang 48 cm, halsomvang 37 cm - bijvoorbeeld een grote Britse Korthaar of Maine Coon",
        ],
      },
    ],
    included: ["1x kattenjas met ingebouwd tuig."],
    notIncluded: "De riem; die klik je zelf aan de twee D-ringen.",
    safetyNote: "Een kat kan zich uit een te los tuig wurmen. Controleer voor elke wandeling of de banden goed aansluiten, en laat je kat de jas eerst een paar keer binnen dragen zodat hij eraan went voordat jullie naar buiten gaan.",
    variants: [
      {
        id: "kattenjas-tuig-roze-s",
        label: "S (25 cm)",
        price: 44.99,
        specs: { "Ruglengte jas": "25 cm", "Borstomvang jas": "42 cm", "Halsomvang jas": "31 cm", "Voorbeeld": "Sphynx of Europese Korthaar", "Kleur": "roze met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/kattenjas-tuig-roze-s/img_1.jpg",
        images: [
          "/assets/products/kattenjas-tuig-roze-s/img_1.jpg",
          "/assets/products/kattenjas-tuig-roze-s/img_2.jpg",
          "/assets/products/kattenjas-tuig-roze/img_3.jpg",
          "/assets/products/kattenjas-tuig-roze-s/img_4.jpg",
          "/assets/products/kattenjas-tuig-roze/img_5.jpg",
          "/assets/products/kattenjas-tuig-roze/img_6.jpg",
          "/assets/products/kattenjas-tuig-roze/img_7.jpg",
          "/assets/products/kattenjas-tuig-roze/img_8.jpg",
          "/assets/products/kattenjas-tuig-roze/img_9.jpg",
          "/assets/products/kattenjas-tuig-roze/img_10.jpg",
        ],
        imageAlts: [
          "Naaktkat met de roze kattenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde kat van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met maat S en M van de jas; maat S is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "Maat S en M naast elkaar, met een ruglengte van 25 en 30 cm",
        ],
      },
      {
        id: "kattenjas-tuig-roze-m",
        label: "M (30 cm)",
        price: 47.50,
        specs: { "Ruglengte jas": "30 cm", "Borstomvang jas": "48 cm", "Halsomvang jas": "37 cm", "Voorbeeld": "grote Britse Korthaar of Maine Coon", "Kleur": "roze met lichtgrijs", "Materiaal buitenzijde": "gewatteerde stof met ruitstiksel", "Materiaal voering": "fleece", "Sluiting": "rits over de rug en klikgesp", "Ingebouwd tuig": "ja, met 2 D-ringen en verstelbare banden", "Verstelbare kraag": "ja, met koord en 2 stoppers", "Reflecterend": "ja, band rond de kraag en stiksels op de tuigbanden", "Waterdicht": "ja", "Windbestendig": "ja", "Seizoen": "herfst en winter" },
        image: "/assets/products/kattenjas-tuig-roze-m/img_1.jpg",
        images: [
          "/assets/products/kattenjas-tuig-roze-m/img_1.jpg",
          "/assets/products/kattenjas-tuig-roze-m/img_2.jpg",
          "/assets/products/kattenjas-tuig-roze/img_3.jpg",
          "/assets/products/kattenjas-tuig-roze-m/img_4.jpg",
          "/assets/products/kattenjas-tuig-roze/img_5.jpg",
          "/assets/products/kattenjas-tuig-roze/img_6.jpg",
          "/assets/products/kattenjas-tuig-roze/img_7.jpg",
          "/assets/products/kattenjas-tuig-roze/img_8.jpg",
          "/assets/products/kattenjas-tuig-roze/img_9.jpg",
          "/assets/products/kattenjas-tuig-roze/img_10.jpg",
        ],
        imageAlts: [
          "Britse Korthaar met de roze kattenjas met ingebouwd tuig aan, van opzij op een witte achtergrond",
          "Dezelfde kat van achteren, met de rits en de twee D-ringen midden op de rug",
          "De jas met het ingebouwde tuig: klikgesp, twee D-ringen en verstelbare banden",
          "Maattabel met maat S en M van de jas; maat M is gemarkeerd",
          "De riem vastgeklikt aan de twee D-ringen op de rug",
          "Detail van de klikgesp met de twee metalen D-ringen midden op de rug",
          "De reflecterende band en stiksels lichten op bij straatverlichting in het donker",
          "Regendruppels parelen van de gewatteerde buitenstof af",
          "De zachte fleecevoering aan de binnenkant van de jas",
          "Maat S en M naast elkaar, met een ruglengte van 25 en 30 cm",
        ],
      },
    ],
  },
]

/**
 * De producten die in de winkel staan.
 *
 * De wandborden staan in een eigen bestand omdat het er zesenveertig
 * zijn die alleen in hun foto en hun tekst verschillen; zie
 * lib/wandborden.ts.
 *
 * Concepten (`published: false`) vallen hier weg, en daarmee overal:
 * overzichten, productpagina's, sitemap, gerelateerde producten en de
 * checkout lezen allemaal uit deze lijst. Eén filter in plaats van een
 * controle op elke plek, want zo'n controle wordt bij de volgende
 * nieuwe pagina vergeten - en dan staat een concept stilletjes te koop.
 *
 * Let op bij het terugzetten van een product naar concept: een product
 * dat ooit verkocht is, hoort hier te blijven staan. lib/orderEmailData.ts
 * zoekt de regels van een bestelling hierin op, en een weggehaald
 * product betekent een bestelbevestiging zonder productnaam.
 */
export const products: Product[] = [...opgeschrevenProducten, ...wandborden].filter(
  (p) => p.published !== false
)

export const categories: Category[] = [
  {
    id: 'dog-feeding',
    name: 'Hondenbakken',
    slug: 'dog-bowls',
    description: 'Verhoogde voerbakken, mangohouten bakken en dubbele metalen voerbakken voor elke hond.',
    image: '/assets/images/feeding-hero.jpg',
  },
  {
    id: 'cat-feeding',
    name: 'Kattenbakken',
    slug: 'cat-bowls',
    description: 'Stijlvolle mangohouten en metalen voerstations speciaal voor katten.',
    image: '/assets/images/feeding-hero.jpg',
  },
  {
    id: 'dog-beds',
    name: 'Hondenmanden',
    slug: 'dog-beds',
    description: 'Van pluche donutmanden tot de Sambo hondenbank en een ruim loungebed.',
    image: '/assets/images/lifestyle-hero.jpg',
  },
  {
    id: 'dog-travel',
    name: 'Onderweg met je hond',
    slug: 'dog-travel',
    description: 'Alles voor onderweg met je hond, van autodekens tot reisaccessoires.',
    image: '/assets/images/travel-hero.jpg',
  },
  {
    id: 'dog-outdoor',
    name: 'Zomerartikelen hond',
    slug: 'dog-pools',
    description: 'Opvouwbare zwembaden en zelfkoelende matten om je hond koel te houden in de zomer.',
    image: '/assets/images/lifestyle-hero.jpg',
  },
  {
    id: 'cat-outdoor',
    name: 'Zomerartikelen kat',
    slug: 'cat-cooling',
    description: 'Zelfkoelende matten voor katten, geen water of stroom nodig.',
    image: '/assets/images/lifestyle-hero.jpg',
  },
  {
    id: 'dog-clothing',
    name: 'Hondenkleding',
    slug: 'dog-clothing',
    description: 'Waterdichte, windbestendige hondenjassen met fleecevoering, ook met ingebouwd tuig.',
    image: '/assets/products/9300000386598590/img_1.jpg',
  },
  {
    id: 'cat-clothing',
    name: 'Kattenkleding',
    slug: 'cat-clothing',
    description: 'Warme, waterdichte kattenjassen, ook speciaal voor naaktkatten zoals de Sphynx.',
    image: '/assets/products/9300000386611069/img_1.jpg',
  },
  {
    id: 'cat-play',
    name: 'Spelen & rusten',
    slug: 'cat-play',
    description: 'Speeltunnels en knusse plekken waar je kat zich kan uitleven en uitrusten.',
    image: '/assets/products/9300000390727042/img_1.jpg',
  },
  {
    id: 'dog-walking',
    name: 'Uitlaten & wandelen',
    slug: 'dog-walking',
    description: 'LED-verlichting die je hond zichtbaar maakt in het donker, voor de wandeling zelf.',
    image: '/assets/products/9300000430046468/img_1.jpg',
  },
  {
    id: 'pet-travel',
    name: 'Vervoer & draagtassen',
    slug: 'pet-travel',
    description: 'Draagtassen voor kleine honden en katten, voor de dierenarts, de auto en de trein.',
    image: '/assets/products/9300000428933517/img_1.jpg',
  },
  {
    id: 'pet-care',
    name: 'Verzorging & schoonmaak',
    slug: 'pet-care',
    description: 'Praktische hulp tegen losse haren op de bank, in de auto en op je kleding.',
    image: '/assets/products/dierenharen-verwijderaar-set/img_1.jpg',
  },
  {
    id: 'dog-decor',
    name: 'Metalen wandborden hond',
    slug: 'dog-signs',
    description: 'Metalen tekstborden in vintage stijl, per hondenras, met een Engelse tekst.',
    image: '/assets/products/metalen-tekstbord-border-collie/img_1.jpg',
  },
  {
    id: 'cat-decor',
    name: 'Metalen wandborden kat',
    slug: 'cat-signs',
    description: 'Metalen tekstborden in vintage stijl, per kattenras, met een Engelse tekst.',
    image: '/assets/products/metalen-tekstbord-maine-coon/img_1.jpg',
  },
]

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

/**
 * De laagste prijs van een product, of `null` zolang geen enkele variant
 * een prijs heeft. Varianten zonder prijs tellen niet mee, zodat een nog
 * niet geprijsde maat de "vanaf"-prijs niet naar beneden trekt.
 */
export function startingPrice(product: Product): number | null {
  const prijzen = product.variants.map((v) => v.price).filter((p): p is number => p !== null)
  return prijzen.length > 0 ? Math.min(...prijzen) : null
}

/**
 * De bestsellers op de homepage, in deze volgorde.
 *
 * Expliciet een lijst en geen filter op `badge`, om twee redenen. De
 * volgorde was anders die van dit bestand, en die zegt niets over wat er
 * verkoopt. En er stonden drie voerbakken tussen: dat zijn drie keer
 * hetzelfde soort product, wat de rij smal maakt terwijl de klant juist
 * de breedte van het assortiment moet zien. Dus hooguit één product per
 * soort.
 *
 * Nu staat de rij vol jassen, voor het winterseizoen. Dat wijkt af van
 * de regel "hooguit één product per soort" hierboven, en dat is bewust:
 * jassen gaan het hardst en het is december. Zes stuks, zodat het twee
 * volle rijen van drie zijn, en met hond en kat door elkaar.
 *
 * De eerste is de jas met de review: op zijn kaart staat zijn eigen
 * cijfer, op de andere vijf de verwijzing ernaar. Loopt het seizoen af,
 * dan is dit de regel om terug te zetten; de rij van ervoor was
 * ['hondenjas', 'verhoogde-hondenbak', 'dierenharen-verwijderaar-set'].
 *
 * Let op bij het bijwerken: hier is geen cijfer uit te lezen. Het meeste
 * gaat via bol, en van de eigen bestellingen bewaren we alleen het
 * totaalbedrag, geen regels per product. Wil je dit ooit op data kunnen
 * baseren, dan moeten de line items van Stripe mee de database in.
 */
const BEST_SELLER_SLUGS = [
  'hondenjas-grijs-rits',
  'hondenjas',
  'kattenjas-tuig',
  'hondenjas-tuig-blauw',
  'kattenjas',
  'hondenjas-antraciet',
] as const

export function getBestSellers(): Product[] {
  return BEST_SELLER_SLUGS.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is Product => Boolean(p)
  )
}

/**
 * De productfamilie: de categorie zonder het dier ervoor.
 *
 * 'dog-clothing' en 'cat-clothing' worden samen 'clothing', 'dog-travel'
 * en 'pet-travel' samen 'travel', en zo verder. Hiermee kan een review
 * over een hondenjas ook op de kaart van een kattenjas staan, zonder
 * dat er ergens een lijst van jasjes bijgehouden moet worden die bij
 * elk nieuw product weer vergeten wordt.
 *
 * Het is dus bewust grover dan de categorie zelf: niet "waar hoort dit
 * in de winkel" maar "gaat dit over hetzelfde soort spul".
 */
export function productFamilie(category: ProductCategory): string {
  return category.replace(/^(dog|cat|pet)-/, '')
}

/**
 * De andere ontwerpen van hetzelfde artikel: de rest van de categorie,
 * zonder het product zelf, in de volgorde van de catalogus.
 *
 * Alleen voor producten die er zelf om vragen met `toonAndereOntwerpen`;
 * bij de rest blijft dit leeg. Zie de toelichting bij dat veld in
 * lib/types.ts.
 *
 * Dat het per categorie gaat, betekent ook per diersoort: onder een
 * hondenbord staan de andere hondenrassen en niet de katten. Wie een
 * bord voor zijn hond zoekt, heeft aan een Ragdoll niets.
 */
export function andereOntwerpen(product: Product): Product[] {
  if (!product.toonAndereOntwerpen) return []
  return products.filter((p) => p.category === product.category && p.slug !== product.slug)
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

/**
 * Hetzelfde artikel in zijn andere kleuren, inclusief het product zelf,
 * in de volgorde van dit bestand. Een lege lijst betekent: dit product
 * heeft geen kleurgenoten.
 *
 * Elke kleur houdt zijn eigen pagina en zijn eigen kaart in het
 * overzicht. Deze functie is er alleen voor het rijtje kleuren bovenaan
 * de productpagina, zodat je van blauw naar roze kunt zonder eerst terug
 * te gaan naar de lijst.
 */
export function colorSiblings(product: Product): Product[] {
  const groep = product.color?.group
  if (!groep) return []
  return products.filter((p) => p.color?.group === groep)
}

/**
 * Looks up a variant by its id, together with the product it belongs to.
 * Used by the checkout API to resolve authoritative prices server-side -
 * never trust a price sent by the client.
 */
export function getVariantById(
  variantId: string
): { product: Product; variant: ProductVariant } | undefined {
  for (const product of products) {
    const variant = product.variants.find((v) => v.id === variantId)
    if (variant) return { product, variant }
  }
  return undefined
}

/**
 * Hond, kat, of allebei - afgeleid uit het voorvoegsel van de categorie.
 *
 * De categorieën heten niet voor niets `dog-...` en `cat-...`; een
 * tweede lijst die per categorie nog eens het dier noemt, zou bij een
 * nieuwe categorie worden vergeten. `pet-...` is bewust voor allebei
 * (verzorging, vervoer) en past dus overal bij.
 */
function dierVanCategorie(category: ProductCategory): 'hond' | 'kat' | 'beide' {
  if (category.startsWith('dog-')) return 'hond'
  if (category.startsWith('cat-')) return 'kat'
  return 'beide'
}

/**
 * De producten onder "Anderen keken ook naar" op een productpagina.
 *
 * Eerst dezelfde categorie: bij een jas zijn dat de andere jassen, en
 * dat is precies de vergelijking die een bezoeker toch al maakt. Daarna
 * de rest van het assortiment voor hetzelfde dier, zodat een categorie
 * met maar één product (vervoer, verzorging) geen halflege rij krijgt,
 * en als laatste de rest - liever een hondenmand onder een kattenjas dan
 * een gat.
 *
 * Binnen elke groep blijft de volgorde van dit bestand gelden. Dat is
 * geen detail: de productpagina's worden bij de build gegenereerd, dus
 * met een willekeurige volgorde zou elke deploy een andere rij opleveren
 * zonder dat er iets aan de winkel veranderd is.
 */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const dier = dierVanCategorie(product.category)
  const anderen = products.filter((p) => p.slug !== product.slug)

  const zelfdeCategorie = anderen.filter((p) => p.category === product.category)
  const zelfdeDier = anderen.filter(
    (p) =>
      p.category !== product.category &&
      (dierVanCategorie(p.category) === dier || dierVanCategorie(p.category) === 'beide')
  )
  const rest = anderen.filter(
    (p) => !zelfdeCategorie.includes(p) && !zelfdeDier.includes(p)
  )

  return [...zelfdeCategorie, ...zelfdeDier, ...rest].slice(0, limit)
}
