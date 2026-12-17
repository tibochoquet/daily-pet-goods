import type { Metadata } from 'next'
import { getProductsByCategory } from '@/lib/products'
import { brandImages } from '@/lib/images'
import CategoryGroupPage from '@/components/shop/CategoryGroupPage'

export const metadata: Metadata = {
  title: 'Katten, alle producten voor jouw kat',
  description:
    'Alles voor jouw kat op één plek: mangohouten en metalen voerstations en zelfkoelende matten voor warme dagen.',
  alternates: { canonical: '/katten' },
}

export default function KattenPage() {
  return (
    <CategoryGroupPage
      sections={[
        {
          id: 'kattenbakken',
          navLabel: 'Kattenbakken',
          breadcrumbLabel: 'Kattenbakken',
          hero: {
            eyebrow: 'Voor jouw kat',
            title: 'Kleine details, groot verschil',
            description:
              'Voerstations die net zo mooi als functioneel zijn. Onze mangohouten en metalen kattenbakken passen naadloos in huis en geven jouw kat een comfortabele, whisker-vriendelijke eetplek.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/katten#kattenbakken',
            image: brandImages.catBowlsCover,
            imageAlt: 'Kat naast een mangohouten voerstation in een lichte woonkamer',
            tags: [
              { label: 'Dubbele Kattenvoerbak Metaal', price: 34.99, href: '/products/dubbele-kattenvoerbak-metaal', top: '76%', left: '45%' },
            ],
          },
          products: getProductsByCategory('cat-feeding'),
        },
        {
          id: 'koelmatten',
          navLabel: 'Zomerartikelen',
          breadcrumbLabel: 'Zomerartikelen katten',
          hero: {
            eyebrow: 'Zomerse verkoeling',
            title: 'Cool blijven, moeiteloos',
            description:
              'Houd jouw kat aangenaam koel op warme dagen met onze zelfkoelende mat. Geen water, stroom of vriezer nodig. De mat activeert automatisch zodra jouw kat erop gaat liggen.',
            ctaLabel: 'Bekijk de mat',
            ctaHref: '/katten#koelmatten',
            image: brandImages.catCoolingCover,
            imageAlt: 'Kat ligt ontspannen op een zelfkoelende mat',
            tags: [
              { label: 'Koelmat voor Katten', price: 39.99, href: '/products/koelmat-kat', top: '78%', left: '55%' },
            ],
          },
          products: getProductsByCategory('cat-outdoor'),
        },
        {
          id: 'kattenkleding',
          navLabel: 'Kattenkleding',
          breadcrumbLabel: 'Kattenkleding',
          hero: {
            eyebrow: 'Warm door de winter',
            title: 'Een extra warme laag voor koude dagen',
            // Zonder aantal, net als bij de hondenjassen: een zin die de
            // jassen telt, klopt na de volgende jas niet meer.
            description:
              'Waterdichte, winddichte kattenjassen met zachte fleecevoering, in 25 en 30 cm ruglengte - met een uitvoering speciaal voor naaktkatten zoals de Sphynx, die geen vacht hebben om hen tegen de kou te beschermen, een fluo uitvoering voor het donker, en jassen waar het tuig al in zit: riem direct aan de D-ringen.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/katten#kattenkleding',
            image: '/assets/products/9300000386611069/img_6.jpg',
            imageAlt: 'Kat met waterdichte kattenjas buiten in de winterkou',
            tags: [
              { label: 'Kattenjas', price: 39.99, href: '/products/kattenjas', top: '64%', left: '32%' },
              { label: 'Kattenjas Naaktkat', price: 39.99, href: '/products/kattenjas-naaktkat', top: '76%', left: '62%' },
              { label: 'Kattenjas Fluo Geelgroen', price: 39.99, href: '/products/kattenjas-fluo-geelgroen', top: '88%', left: '38%' },
            ],
          },
          products: getProductsByCategory('cat-clothing'),
        },
        {
          id: 'spelen',
          navLabel: 'Spelen & rusten',
          breadcrumbLabel: 'Spelen & rusten',
          hero: {
            eyebrow: 'Nieuwsgierig van nature',
            title: 'Eerst spelen, dan lekker languit',
            description:
              'Een kattentunnel van 95 cm om doorheen te kruipen en je in te verstoppen, en voor het dutje daarna een zelfverwarmende mat of een hangmat die zonder boren over de radiator haakt.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/katten#spelen',
            image: '/assets/products/9300000390727042/img_7.jpg',
            imageAlt: 'Kat ligt in een grijze kattentunnel met kussen in de woonkamer',
            tags: [
              { label: 'Kattentunnel met Kussen', price: 34.99, href: '/products/kattentunnel', top: '72%', left: '48%' },
            ],
          },
          products: getProductsByCategory('cat-play'),
        },
        {
          id: 'vervoer',
          navLabel: 'Vervoer & draagtassen',
          breadcrumbLabel: 'Vervoer & draagtassen',
          hero: {
            eyebrow: 'Rustig onderweg',
            title: 'Naar de dierenarts zonder stress',
            description:
              'Een draagtas met gaas aan drie kanten, zodat je kat frisse lucht krijgt en naar buiten kan kijken. Via de bovenklep of de voorkant zet je haar er rustig in, en met de afneembare schouderband draag je haar makkelijk.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/katten#vervoer',
            image: '/assets/products/9300000428933517/img_8.jpg',
            imageAlt: 'Rode kat kijkt door de open voorkant van een blauwe draagtas naar buiten',
          },
          // Dezelfde draagtassen als op /honden: ze zijn voor allebei.
          products: getProductsByCategory('pet-travel'),
        },
        {
          id: 'verzorging',
          navLabel: 'Verzorging',
          breadcrumbLabel: 'Verzorging',
          hero: {
            eyebrow: 'Kattenharen, overal',
            title: 'Weg met haren op de bank',
            description:
              'Een driedelige set tegen losse haren: een borstelhandschoen voor de vacht, een haarverwijderaar voor tapijt en bank, en een textielhandschoen voor je kleding en de autostoelen.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/katten#verzorging',
            image: '/assets/products/dierenharen-verwijderaar-set/img_8.jpg',
            imageAlt: 'De haarverwijderaar trekt losse haren van een stoffen bank',
            tags: [
              { label: 'Verwijderaar Set 3-delig', price: 29.99, href: '/products/dierenharen-verwijderaar-set', top: '70%', left: '45%' },
            ],
          },
          // Eén set voor hond en kat; de losse verwijderaar en de aparte
          // honden- en kattenversies zijn uit het assortiment.
          products: [...getProductsByCategory('cat-care'), ...getProductsByCategory('pet-care')],
        },
        {
          id: 'wandborden',
          navLabel: 'Metalen wandborden',
          breadcrumbLabel: 'Metalen wandborden',
          hero: {
            eyebrow: 'Aan de muur',
            title: 'Een kat kijkt er anders tegenaan',
            description:
              'Metalen tekstborden in vintage stijl, met een foto van het ras en een Engelse tekst eronder. Afgeronde hoeken en vier gaatjes in de hoeken om ze op te hangen, en voordeliger als je er twee neemt.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/katten#wandborden',
            // Zie /honden: ook hier staat voorlopig een bordfoto.
            image: '/assets/products/metalen-tekstbord-maine-coon/img_1.jpg',
            imageAlt: 'Metalen wandbord met een Maine Coon en een Engelse tekst',
          },
          products: getProductsByCategory('cat-decor'),
        },
      ]}
    />
  )
}
