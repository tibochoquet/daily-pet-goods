/**
 * Central image registry for Daily Pet Goods.
 * All brand images live in /public/assets/images/.
 * Each image is used exactly once - update paths here to swap.
 *
 * Kerst 2026: zes beelden staan op hun kerstversie (`*-kerst.jpg`).
 * Dezelfde scenes, dezelfde uitsnede en dezelfde producten op dezelfde
 * plek - alleen aangekleed. De gewone foto's staan er nog naast, dus na
 * de feestdagen zet je de zes paden hieronder terug; de alt-teksten bij
 * de gebruikers moeten dan mee, want die beschrijven nu de kerstmutsen.
 * Nieuwe bestandsnamen in plaats van de oude overschrijven, omdat een
 * ongewijzigde URL bij bezoekers en op de CDN nog de oude foto kan
 * blijven serveren.
 */

export const brandImages = {
  /** Kerst: golden retriever met kerstmuts en kersttrui op het grijze loungebed, grijze kat ernaast, kerstboom erachter. Used: homepage hero, desktop only. Normaal: heromain.jpeg */
  heroMain: '/assets/images/heromain-kerst.jpg',

  /** Kerst: Cavalier King Charles spaniël en Britse korthaar met kerstmuts op een hondenmand, kerstboom en haard erachter. Used: homepage hero, phone only. Normaal: hero-mobile-lifestyle.jpg */
  heroMobile: '/assets/images/hero-mobile-lifestyle-kerst.jpg',

  /** Kerst: dezelfde flat-lay van mand, tas, tuigje, bakken en riem, met kerstboom, dennengroen en lichtjes erbij. Used: editorial section homepage. Normaal: accecoires.jpeg */
  accessories: '/assets/images/accecoires-kerst.jpg',

  /** Lifestyle - golden retriever on cream lounge bed, grey cat on armchair. Used: about page hero. */
  lifestyleHero: '/assets/images/lifestyle-hero.jpg',

  /** Feeding scene - dog + cat eating from elevated wood/steel feeders. Used: dog bowls category. */
  feedingHero: '/assets/images/feeding-hero.jpg',

  /** Travel scene - woman with golden retriever on harness, car & collapsible bowl. Used: dog travel category. */
  travelHero: '/assets/images/travel-hero.jpg',

  /** Dachshund with elevated wood feeders. Used: /honden hondenbakken section hero. */
  dogBowlsCover: '/assets/images/hondenbakken_cover.jpg',

  /** Grey cat with mango wood feeding station. Used: /katten kattenbakken section hero. */
  catBowlsCover: '/assets/images/kattenbakken_cover.jpg',

  /** Golden retrievers in donut/lounge beds. Used: /honden hondenmanden section hero. */
  dogBedsCover: '/assets/images/hondenmanden_cover.jpg',

  /** Dachshund in car with travel cover & bottle. Used: /honden onderweg section hero. */
  dogTravelCover: '/assets/images/travel_cover.jpg',

  /** Labrador aan een blauw oplichtende LED-riem op een natte laan in de schemering. Used: /honden uitlaten section hero. */
  dogWalkingCover: '/assets/images/uitlaten_cover.jpg',

  /** Dachshund beside foldable pool & cooling mats in garden. Used: /honden zwembaden section hero. */
  dogPoolsCover: '/assets/images/zwembaden-koelmat.jpg',

  /** Tabby cat lying on a cooling mat. Used: /katten koelmatten section hero. */
  catCoolingCover: '/assets/images/koelmatkat.jpg',

  /** Kerst: dezelfde woonkamer met mand, kat en bakken, nu met kerstboom en cadeaus. Used: shop page hero - de hotspots in app/shop/page.tsx wijzen nog naar dezelfde plekken. Normaal: vanalles.jpg */
  lifestyleGeneral: '/assets/images/vanalles-kerst.jpg',

  /** Kerst: dezelfde donutmand, nu met kerstmuts en kersttrui, kerstboom met cadeaus erachter. Used: homepage "Honden" category tile. Normaal: honden_cover.jpg */
  hondenTile: '/assets/images/honden_cover-kerst.jpg',

  /** Kerst: dezelfde kat bij het houten voerstation, nu met kerstmuts en kersttrui. Used: homepage "Katten" category tile. Normaal: katten_cover.jpg */
  kattenTile: '/assets/images/katten_cover-kerst.jpg',
} as const

export type BrandImageKey = keyof typeof brandImages
