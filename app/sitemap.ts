import type { MetadataRoute } from 'next'
import { products } from '@/lib/products'
import { blogPosts } from '@/lib/blog'
import { SITE_URL } from '@/lib/business'

/**
 * Wanneer de zichtbare teksten en prijzen voor het laatst veranderden.
 *
 * Deze datum komt als `lastmod` bij elke pagina in de sitemap te staan,
 * en dat is het enige signaal dat wij Google kunnen geven om opnieuw te
 * komen kijken. Stond er geen datum, dan ziet Google aan de sitemap niet
 * dat er iets veranderd is en blijft een oude beschrijving in de
 * zoekresultaten staan tot hij zelf weer langskomt. Dat kan weken duren,
 * en precies dat gebeurde na Black Friday: de actieteksten waren op
 * 1 december van de site af, maar stonden in de zoekresultaten nog.
 *
 * Met de hand gezet, en bewust niet `new Date()`. Deze sitemap is
 * statisch: hij wordt één keer per build gegenereerd, en anders dan de
 * pagina's heeft /sitemap.xml in de buildlijst geen hervalidatietijd.
 * `new Date()` zou dus bij elke deploy alle pagina's als gewijzigd
 * stempelen, ook bij een deploy die niets verandert wat een bezoeker
 * ziet - en een site die altijd "net gewijzigd" roept, leert Google om
 * de datum te negeren. Dan is het signaal weg op het moment dat je het
 * nodig hebt.
 *
 * Eén datum voor de hele site. Een pagina die niet veranderde krijgt hem
 * dus ook; dat is de prijs van niet per pagina bijhouden wanneer welke
 * tekst is aangeraakt, en voor een winkel van deze omvang is dat een
 * eerlijke ruil - de meeste deploys raken de prijzen, badges of
 * reviewregels op alle productpagina's tegelijk.
 *
 * Dus: zet deze datum op vandaag als je teksten, prijzen of foto's
 * aanpast die in de zoekresultaten mogen opduiken. Vergeet je het, dan is
 * er niets stuk - Google komt dan op zijn eigen moment langs, net als
 * voordat deze datum er stond.
 *
 * De offset staat er expliciet in: "2026-12-02" zonder offset leest Node
 * als UTC, en dan is het hier al de dag ervoor.
 */
const CONTENT_UPDATED = new Date('2026-12-02T00:00:00+01:00')

/**
 * Only real, indexable content routes go here. Legal pages are deliberately
 * noindex (see their metadata), so they're deliberately left out too -
 * listing a noindex page in the sitemap sends search engines a
 * contradictory signal. Transactional pages (/checkout, /winkelwagen)
 * aren't content and don't belong in a sitemap either.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: CONTENT_UPDATED, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/shop`, lastModified: CONTENT_UPDATED, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/honden`, lastModified: CONTENT_UPDATED, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/katten`, lastModified: CONTENT_UPDATED, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/blog`, lastModified: CONTENT_UPDATED, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: CONTENT_UPDATED, changeFrequency: 'yearly', priority: 0.4 },
  ]

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  // Een blogpost heeft zijn eigen datum, en die is nauwkeuriger dan de
  // datum hierboven: de post is sinds het publiceren niet veranderd.
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.5,
  }))

  return [...staticRoutes, ...productRoutes, ...blogRoutes]
}
