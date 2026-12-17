import Image from 'next/image'
import { formatPrice } from '@/lib/business'
import Link from 'next/link'
import type { Product } from '@/lib/types'
import { productFamilie, products, startingPrice } from '@/lib/products'
import Badge from '@/components/ui/Badge'
import Sterren from '@/components/shop/Sterren'
import { findPublishedReviews } from '@/lib/db/reviews'
import { reviewCijfer, reviewsElders } from '@/lib/reviews'
import SaleBadge from '@/components/sale/SaleBadge'
import { pricingFor } from '@/lib/sale'
import { isPreorder, preorderLabel } from '@/lib/preorder'

interface ProductCardProps {
  product: Product
}

/**
 * Reviews op de kaart.
 *
 * Alleen van producten uit dezelfde familie: een review over een
 * hondenjas staat ook op de kaart van een kattenjas, maar niet op die
 * van een voerbak. Dat is niet alleen netter, het is ook het enige
 * eerlijke argument om een review over een ánder product te tonen -
 * dat hij over hetzelfde soort spul gaat.
 *
 * Bij het product zelf staat zijn eigen cijfer; bij een ander product
 * staat de productnaam erbij. Zonder die naam zouden vijf sterren onder
 * een kattenjas een oordeel over die kattenjas beloven.
 *
 * Geen link naar dat andere product: de kaart zit al in een <Link> naar
 * zijn eigen product, en een link in een link is geen geldige HTML.
 */
async function kaartReview(product: Product) {
  const alle = await findPublishedReviews()
  if (alle.length === 0) return null

  const eigen = reviewCijfer(alle, product.slug)
  if (eigen.aantal > 0) return { soort: 'eigen' as const, ...eigen }

  const familie = productFamilie(product.category)
  const [elders] = reviewsElders(
    alle.filter((r) => {
      const ander = products.find((p) => p.slug === r.productSlug)
      return ander && productFamilie(ander.category) === familie
    }),
    product.slug,
    1
  )
  if (!elders) return null
  return { soort: 'ander' as const, rating: elders.rating, productNaam: elders.productName }
}

export default async function ProductCard({ product }: ProductCardProps) {
  const review = await kaartReview(product)
  /**
   * Een foto die zelf al een witte rand heeft, krijgt een witte
   * achtergrond en wordt niet bijgesneden.
   *
   * De metalen wandborden hebben zuiver witte hoeken en ophanggaatjes:
   * op het gewone beige zijn dat vier witte vlekken. En `object-cover`
   * zou bij het ene liggende bord de tekst van de zijkanten afsnijden,
   * terwijl `object-contain` bij een vierkante foto in een vierkant vak
   * precies hetzelfde oplevert als cover.
   */
  const witteFoto = product.fotoAchtergrond === 'wit'
  const cover = product.variants[0]
  const price = startingPrice(product)
  const pricing = pricingFor(price)
  const multipleVariants = product.variants.length > 1
  /**
   * Een server component, dus dit gaat naar de serverklok - dezelfde als
   * die van de productpagina en de checkout. Na de verzenddatum valt het
   * label vanzelf weg en staat er weer "Nieuw".
   */
  const preorder = isPreorder(product) && product.shipsFrom
    ? preorderLabel(product.shipsFrom)
    : null
  /**
   * Eén label linksboven. Bij een pre-order gaat die plek naar
   * "Pre-order": dat zegt meer dan "Nieuw", en twee labels naast elkaar
   * maken van een productfoto een prikbord.
   */
  const badge = preorder ? ('preorder' as const) : product.badge

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      {/* Image */}
      <div
        className={`relative aspect-square overflow-hidden rounded-2xl mb-4 ${
          witteFoto ? 'bg-[#FAFAF7]' : 'bg-[#F3EDE3]'
        }`}
      >
        <Image
          src={cover.image}
          alt={product.name}
          fill
          className={`group-hover:scale-[1.03] transition-transform duration-700 ease-out ${
            witteFoto ? 'object-contain' : 'object-cover'
          }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {badge && (
          <div className="absolute top-4 left-4">
            <Badge variant={badge} />
          </div>
        )}
        {/* Rechtsboven, zodat dit nooit over een "Bestseller" of "Nieuw"
            linksboven heen valt. */}
        {pricing?.active && (
          <div className="absolute top-4 right-4">
            <SaleBadge />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-0.5">
        <h3 className="font-serif text-[#1A1A1A] text-lg leading-snug mb-1 group-hover:text-[#2C4A3E] transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-[#6B7280] leading-relaxed mb-2 line-clamp-1">
          {product.shortDescription}
        </p>

        {/* Boven de prijs en niet onder de foto: wie langs een rij
            kaarten scrolt, leest naam, oordeel en prijs dan in één
            beweging. */}
        {review && (
          <div className="mb-2.5 flex items-center gap-1.5">
            <Sterren waarde={review.soort === 'eigen' ? review.gemiddelde : review.rating} grootte={13} />
            {review.soort === 'eigen' ? (
              <span className="text-xs text-[#4B5563]">
                <span className="font-semibold text-[#1A1A1A]">
                  {review.gemiddelde.toFixed(1).replace('.', ',')}
                </span>{' '}
                · {review.aantal} {review.aantal === 1 ? 'review' : 'reviews'}
              </span>
            ) : (
              /* line-clamp-1 zodat een lange productnaam de kaart niet
                 scheef trekt; de hele naam staat op de productpagina. */
              <span className="text-xs text-[#6B7280] line-clamp-1">over onze {review.productNaam}</span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-sm text-[#1A1A1A]">
            {pricing === null ? (
              <span className="font-medium text-[#6B7280]">Prijs volgt</span>
            ) : pricing.active ? (
              <>
                <span className="text-[#9CA3AF]">Vanaf </span>
                {/* nowrap per bedrag, zodat het euroteken niet op een
                    eigen regel belandt - zie de winkelwagen. */}
                <span className="whitespace-nowrap font-bold text-bf-red">{formatPrice(pricing.current)}</span>{' '}
                <s className="whitespace-nowrap text-[#9CA3AF] decoration-[#9CA3AF]">
                  {formatPrice(pricing.base)}
                </s>
              </>
            ) : (
              <>
                <span className="text-[#9CA3AF]">Vanaf </span>
                <span className="font-medium">{formatPrice(pricing.current)}</span>
              </>
            )}
          </span>
          {multipleVariants && (
            <span className="text-xs text-[#9CA3AF] tracking-wide">
              {product.variants.length} varianten
            </span>
          )}
        </div>

        {/* De datum hoort bij de prijs en niet alleen bij het label
            linksboven: wie langs een rij kaarten scrolt, leest hier wat
            "Pre-order" concreet betekent. */}
        {preorder && (
          <p className="mt-1.5 text-xs text-[#6B7280]">Verzonden vanaf {preorder}</p>
        )}
      </div>
    </Link>
  )
}
