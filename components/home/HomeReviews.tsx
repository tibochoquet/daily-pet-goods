import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Sterren from '@/components/shop/Sterren'
import { findPublishedReviews } from '@/lib/db/reviews'
import { uitgelichteReview } from '@/lib/reviews'

/**
 * Reviews op de homepage.
 *
 * Hier staat bij elke review om welk product het gaat, met een link
 * erheen. Niet alleen omdat het moet - op een homepage gaat een review
 * per definitie over een ander product dan de pagina zelf - maar omdat
 * het de review bruikbaar maakt: wie dit leest en nieuwsgierig wordt,
 * wil weten wélke jas het is.
 *
 * Hoeveel er staan hangt af van wat er gepubliceerd is. Bij niets
 * rendert deze sectie zichzelf niet; een kopje "Wat klanten zeggen"
 * boven een leeg vak is erger dan geen kopje.
 */

/** Drie is één rij; meer maakt van de homepage een reviewpagina. */
const MAX_OP_HOMEPAGE = 3

export default async function HomeReviews() {
  const alle = await findPublishedReviews()
  if (alle.length === 0) return null

  // huidigeSlug is null: op de homepage gaat geen enkele review over
  // "dit product", dus bij alle staat de productnaam erbij.
  const items = alle.slice(0, MAX_OP_HOMEPAGE).map((r) => ({ id: r.id, ...uitgelichteReview(r, null) }))
  const alleen = items.length === 1

  return (
    <section className="py-16 md:py-24 bg-[#FAFAF7] border-t border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-[#C8745A] uppercase tracking-wider mb-2">Reviews</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1A1A1A]">
            Wat klanten zeggen
          </h2>
          <p className="text-[#6B7280] mt-3 max-w-xl mx-auto leading-relaxed">
            Van mensen die het product echt gekocht hebben. We plaatsen elke review, ook een kritische.
          </p>
        </div>

        {/* Eén review in een raster van drie laat twee gaten vallen, dus
            dan wordt het één gecentreerd blok. */}
        <div
          className={
            alleen
              ? 'max-w-2xl mx-auto'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start'
          }
        >
          {items.map((r) => (
            <article
              key={r.id}
              className="bg-white border border-[#E8E2D9] rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                <Sterren waarde={r.rating} grootte={18} />
                {r.geverifieerd && (
                  <span className="rounded-full bg-[#2C4A3E]/10 px-2 py-0.5 text-[11px] font-medium text-[#2C4A3E]">
                    Geverifieerde koper
                  </span>
                )}
              </div>

              <p
                className={`font-serif text-[#1A1A1A] leading-relaxed whitespace-pre-wrap ${
                  alleen ? 'text-lg sm:text-xl' : 'text-[15px]'
                }`}
              >
                &ldquo;{r.tekst}&rdquo;
              </p>

              <p className="mt-4 text-sm text-[#6B7280]">
                {r.naam} &middot; {r.datum}
              </p>

              {r.overProduct && (
                <Link
                  href={`/products/${r.overProduct.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#2C4A3E] hover:gap-2.5 transition-all"
                >
                  {r.overProduct.naam}
                  <ArrowRight size={15} />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
