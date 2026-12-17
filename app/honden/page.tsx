import type { Metadata } from 'next'
import { getProductsByCategory } from '@/lib/products'
import { brandImages } from '@/lib/images'
import CategoryGroupPage from '@/components/shop/CategoryGroupPage'

export const metadata: Metadata = {
  title: 'Honden, alle producten voor jouw hond',
  description:
    'Alles voor jouw hond op één plek: verhoogde voerbakken, hondenmanden, reisbenodigdheden en zomerse zwembaden & koelmatten.',
  alternates: { canonical: '/honden' },
}

export default function HondenPage() {
  return (
    <CategoryGroupPage
      sections={[
        {
          id: 'hondenbakken',
          navLabel: 'Hondenbakken',
          breadcrumbLabel: 'Hondenbakken',
          hero: {
            eyebrow: 'Voeding & comfort',
            title: 'Eten wordt een ritueel',
            description:
              'Verhoogde voerbakken en handgemaakte mangohouten bakken, ontworpen voor een natuurlijke eethouding en een net zo mooi plekje in huis als aan tafel.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/honden#hondenbakken',
            image: brandImages.dogBowlsCover,
            imageAlt: 'Hond naast houten voerbakken met roestvrijstalen inzet',
            tags: [
              { label: 'Verhoogde Hondenbak', price: 39.99, href: '/products/verhoogde-hondenbak', top: '58%', left: '34%' },
              { label: 'Voerbak Mangohout', price: 29.99, href: '/products/voerbak-mangohout', top: '78%', left: '50%' },
            ],
          },
          products: getProductsByCategory('dog-feeding'),
        },
        {
          id: 'hondenmanden',
          navLabel: 'Hondenmanden',
          breadcrumbLabel: 'Hondenmanden',
          hero: {
            eyebrow: 'Rust & comfort',
            title: 'Een plek om helemaal tot rust te komen',
            description:
              'Van zachte pluche donut manden tot de structurele Sambo mand en een ruim loungebed, plus een zelfverwarmende mat en een hangmat voor aan de radiator voor de koude maanden. Elke plek is ontworpen voor een goede nachtrust en een mooi plekje in huis.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/honden#hondenmanden',
            image: brandImages.dogBedsCover,
            imageAlt: 'Honden rustend in pluche donut- en loungemanden in een woonkamer',
            tags: [
              { label: 'Hondenmand Donut', price: 49.99, href: '/products/hondenmand-donut', top: '70%', left: '37%' },
              { label: 'Hondenmand Lounge', price: 49.99, href: '/products/hondenmand-lounge', top: '75%', left: '77%' },
            ],
          },
          products: getProductsByCategory('dog-beds'),
        },
        {
          id: 'onderweg',
          navLabel: 'Onderweg met je hond',
          breadcrumbLabel: 'Onderweg met je hond',
          hero: {
            eyebrow: 'Op avontuur',
            title: 'Overal thuis, ook onderweg',
            description:
              'Een waterdichte achterbankbeschermer die je auto beschermt en jouw hond een vertrouwde, comfortabele plek geeft, van de dagelijkse rit tot de lange vakantiereis.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/honden#onderweg',
            image: brandImages.dogTravelCover,
            imageAlt: 'Hond op een waterdichte achterbankbeschermer in de auto',
            tags: [
              { label: 'Achterbankbeschermer Auto', price: 34.99, href: '/products/achterbankbeschermer-auto', top: '65%', left: '50%' },
            ],
          },
          // Reisspullen voor de hond plus wat hond en kat delen.
          products: [...getProductsByCategory('dog-travel'), ...getProductsByCategory('pet-travel')],
        },
        {
          id: 'zwembaden',
          navLabel: 'Zomerartikelen',
          breadcrumbLabel: 'Zomerartikelen',
          hero: {
            eyebrow: 'Zomer essentials',
            title: 'De zomer begint hier',
            description:
              'Premium verkoelende essentials, ontworpen om jouw hond comfortabel te houden tijdens warme zomerdagen. Opvouwbare zwembaden zonder pomp, en een zelfkoelende mat voor binnen en buiten.',
            ctaLabel: 'Shop de collectie',
            ctaHref: '/honden#zwembaden',
            image: brandImages.dogPoolsCover,
            imageAlt: 'Hond naast een opvouwbaar zwembad en koelmat in de tuin',
            tags: [
              { label: 'Opvouwbaar Hondenzwembad', price: 37.95, href: '/products/opvouwbaar-hondenzwembad', top: '75%', left: '32%' },
              { label: 'Zelfkoelende Koelmat', price: 29.95, href: '/products/koelmat-hond', top: '85%', left: '84%' },
            ],
          },
          products: getProductsByCategory('dog-outdoor'),
        },
        {
          id: 'uitlaten',
          navLabel: 'Uitlaten & wandelen',
          breadcrumbLabel: 'Uitlaten & wandelen',
          hero: {
            eyebrow: 'Zichtbaar in het donker',
            title: 'Gezien worden telt',
            description:
              'In de herfst en winter wandel je in het donker. Een LED-halsband voor kleine honden en een oplaadbare LED-riem van 120 cm maken jou en je hond van ver zichtbaar voor fietsers en automobilisten.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/honden#uitlaten',
            image: brandImages.dogWalkingCover,
            imageAlt: 'Labrador loopt aan een blauw oplichtende LED-riem over een natte laan in de schemering',
          },
          products: getProductsByCategory('dog-walking'),
        },
        {
          id: 'hondenkleding',
          navLabel: 'Hondenkleding',
          breadcrumbLabel: 'Hondenkleding',
          hero: {
            eyebrow: 'Klaar voor elk weer',
            title: 'Warm, droog en goed zichtbaar',
            // Bewust zonder te tellen hoeveel jassen het er zijn: die
            // zin klopte na elke nieuwe jas een dag later niet meer.
            description:
              'Waterdichte winterjassen met zachte fleecevoering, in jaslengtes van 25 tot 50 cm. Met een reflecterende strook, een fluo uitvoering voor het donker of een rits over de hele rug - en nieuw: twee jassen waar het tuig al in zit, zodat je de riem direct aan de D-ringen klikt.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/honden#hondenkleding',
            image: '/assets/products/9300000386598590/img_6.jpg',
            imageAlt: 'Jack Russell met groene hondenjas tijdens een winterse wandeling',
            tags: [
              { label: 'Groene hondenjas', price: 39.99, href: '/products/hondenjas', top: '70%', left: '32%' },
              { label: 'Hondenjas Fluo Geelgroen', price: 39.99, href: '/products/hondenjas-fluo-geelgroen', top: '82%', left: '62%' },
            ],
          },
          products: getProductsByCategory('dog-clothing'),
        },
        {
          id: 'verzorging',
          navLabel: 'Verzorging',
          breadcrumbLabel: 'Verzorging',
          hero: {
            eyebrow: 'Na de wandeling',
            title: 'Haren op de bank horen erbij',
            description:
              'Een driedelige set tegen losse haren: een borstelhandschoen voor de vacht, een haarverwijderaar voor tapijt en bank, en een textielhandschoen voor je kleding en de autostoelen.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/honden#verzorging',
            image: '/assets/products/dierenharen-verwijderaar-set/img_1.jpg',
            imageAlt: 'De drie delen van de haarverwijderaar-set bij een liggende hond',
            tags: [
              { label: 'Verwijderaar Set 3-delig', price: 29.99, href: '/products/dierenharen-verwijderaar-set', top: '70%', left: '48%' },
            ],
          },
          // Eén set voor hond en kat; de losse verwijderaar en de aparte
          // honden- en kattenversies zijn uit het assortiment.
          products: [...getProductsByCategory('dog-care'), ...getProductsByCategory('pet-care')],
        },
        {
          id: 'wandborden',
          navLabel: 'Metalen wandborden',
          breadcrumbLabel: 'Metalen wandborden',
          hero: {
            eyebrow: 'Aan de muur',
            title: 'Zonder hond is het maar een huis',
            description:
              'Metalen tekstborden in vintage stijl, met een foto van het ras en een Engelse tekst eronder. Afgeronde hoeken en vier gaatjes in de hoeken om ze op te hangen, en voordeliger als je er twee neemt.',
            ctaLabel: 'Bekijk de collectie',
            ctaHref: '/honden#wandborden',
            // Een bordfoto als sectiebeeld. Hij wordt hier naar 16:9
            // bijgesneden en gaat half onder de donkere laag, dus dit is
            // de plek voor een echte sfeerfoto zodra die er is.
            image: '/assets/products/metalen-tekstbord-shih-tzu-liggend/img_1.jpg',
            imageAlt: 'Metalen wandbord met een Shih Tzu en een Engelse tekst',
          },
          products: getProductsByCategory('dog-decor'),
        },
      ]}
    />
  )
}
