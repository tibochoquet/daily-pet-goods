import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/lib/products'
import ProductCard from '@/components/shop/ProductCard'

/**
 * De metalen wandborden op de homepage: één voor de hond, één voor de
 * kat.
 *
 * Twee voorbeelden en geen rij van zes, want de borden verschillen
 * alleen in het ras erop. Zes naast elkaar zou zes keer hetzelfde
 * product zijn; twee laten zien wát het is, en de twee links eronder
 * brengen je naar alle rassen.
 *
 * Welke twee staat hieronder met de hand ingesteld, net als de
 * bestsellers. Een ras kiezen is een smaakkeuze - de Golden Retriever en
 * de Maine Coon zijn populaire rassen met een duidelijke foto - en dat
 * is geen beslissing die je aan een filter wilt overlaten.
 *
 * Staat een van de twee niet in de winkel (bijvoorbeeld zolang de
 * borden nog concept zijn), dan valt hij hier stilzwijgend weg. Zijn ze
 * er geen van beide, dan rendert deze sectie zichzelf niet: een kopje
 * boven een leeg vak is erger dan geen kopje.
 */
const OP_DE_HOMEPAGE = [
  'metalen-tekstbord-golden-retriever',
  'metalen-tekstbord-maine-coon',
] as const

export default function Wandborden() {
  const getoond = OP_DE_HOMEPAGE.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p) => p !== undefined
  )
  if (getoond.length === 0) return null

  return (
    <section className="py-16 md:py-24 bg-[#F3EDE3] border-t border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-[#C8745A] uppercase tracking-wider mb-2">Nieuw</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1A1A1A]">
            Metalen wandborden
          </h2>
          <p className="text-[#6B7280] mt-3 max-w-xl mx-auto leading-relaxed">
            Tekstborden in vintage stijl, met jouw ras erop. Twee borden samen voor{' '}
            <span className="whitespace-nowrap font-semibold text-[#1A1A1A]">&euro; 49,99</span>, ook
            een hondenbord en een kattenbord door elkaar.
          </p>
        </div>

        {/* Twee kaarten in een raster van zeven kolommen breed zouden
            twee eilandjes links zijn, dus dit blok blijft smal en staat
            gecentreerd - net als een losse review hierboven. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-12 max-w-2xl mx-auto">
          {getoond.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
          <Link
            href="/honden#wandborden"
            className="inline-flex items-center gap-2 text-[#2C4A3E] font-medium text-sm hover:gap-3 transition-all"
          >
            Alle borden voor honden
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/katten#wandborden"
            className="inline-flex items-center gap-2 text-[#2C4A3E] font-medium text-sm hover:gap-3 transition-all"
          >
            Alle borden voor katten
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
