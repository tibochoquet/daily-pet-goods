import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /**
   * public/ zit niet vanzelf in de serverless bundel. De webhook leest
   * deze twee pdf's om ze als bijlage bij de bestelbevestiging te doen,
   * dus die moeten expliciet mee.
   */
  outputFileTracingIncludes: {
    '/api/webhooks/stripe': ['./public/legal/**/*'],
    // De productselectietool wordt op de server gelezen in plaats van
    // vanuit public/ geserveerd, zodat hij achter het wachtwoord blijft.
    // Zonder deze regel zit het bestand niet in de bundel.
    '/selectie': ['./selectie-app/**/*'],
  },
  async redirects() {
    return [
      { source: '/dog-bowls', destination: '/honden#hondenbakken', permanent: true },
      { source: '/dog-beds', destination: '/honden#hondenmanden', permanent: true },
      { source: '/dog-travel', destination: '/honden#onderweg', permanent: true },
      { source: '/dog-pools', destination: '/honden#zwembaden', permanent: true },
      { source: '/cat-bowls', destination: '/katten#kattenbakken', permanent: true },
      { source: '/cat-cooling', destination: '/katten#koelmatten', permanent: true },
      { source: '/terms', destination: '/algemene-voorwaarden', permanent: true },

      // De haarverwijderaars zijn uit het assortiment, nu ook de
      // driedelige set waar de oudere pagina's eerst naar doorwezen. Er is
      // geen vervanger, dus ze komen uit bij het overzicht in plaats van
      // bij een 404 - deze pagina's stonden in de sitemap en zijn dus
      // geïndexeerd.
      ...['hondenharen-verwijderaar', 'kattenharen-verwijderaar', 'hondenharen-verwijderaar-rhino',
          'kattenharen-verwijderaar-rhino', 'dierenharen-verwijderaar-rhino',
          'dierenharen-verwijderaar', 'dierenharen-verwijderaar-set'].map((slug) => ({
        source: `/products/${slug}`,
        destination: '/shop',
        permanent: true,
      })),

      // Uit het assortiment per 17 december 2026. Elk wijst naar wat er
      // het dichtst bij komt: de bamboe hondenvoerbak naar de andere
      // verhoogde hondenbak, de kattenversie naar de kattenbakken (daar is
      // geen verhoogde meer), en de tunnel naar de rest van spelen & rusten.
      { source: '/products/verhoogde-voerbak-bamboe-hond', destination: '/products/verhoogde-hondenbak', permanent: true },
      { source: '/products/verhoogde-voerbak-bamboe-kat', destination: '/katten#kattenbakken', permanent: true },
      { source: '/products/kattentunnel', destination: '/katten#spelen', permanent: true },
    ]
  },
  images: {
    /**
     * De beeldoptimalisatie van Vercel staat uit.
     *
     * Op 6 november 2026 raakte het quotum op en gaf /_next/image overal
     * 402 (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED) - niet alleen bij de
     * nieuwe producten maar bij elke afbeelding die nog niet in de cache
     * zat. De halve winkel stond daardoor zonder foto's.
     *
     * Zonder optimalisatie serveert next/image het bronbestand zoals het
     * is. Dat kan hier, omdat de productfoto's al als 1200x1200 JPG van
     * 100 tot 300 KB in de repo staan. Wat we inleveren is WebP/AVIF en
     * het verkleinen per schermbreedte: een telefoon haalt nu hetzelfde
     * bestand op als een desktop.
     *
     * Wil je het terug, dan heb je een plan met meer transformaties
     * nodig, of minder bronafbeeldingen. Zet deze regel dan weer uit en
     * controleer /_next/image voordat je het live laat staan.
     */
    unoptimized: true,
    qualities: [75, 80, 85, 88, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
