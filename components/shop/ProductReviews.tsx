import Link from 'next/link'
import type { ReviewRow } from '@/lib/db/schema'
import Sterren from '@/components/shop/Sterren'
import { REVIEW_REQUEST_DAYS_AFTER_SHIPPING } from '@/lib/reviews'

/**
 * Reviews op de productpagina.
 *
 * Twee blokken: de reviews over dit product, en daaronder de nieuwste
 * reviews over andere producten. Dat tweede blok staat er omdat een
 * product dat net online staat anders doodstil blijft, maar het mag
 * nooit op het eerste gaan lijken: bij elke kaart staat over welk
 * product hij gaat, met een link erheen, en die reviews tellen niet mee
 * in het gemiddelde hierboven.
 *
 * De uitleg onderaan is geen vrijblijvende tekst: de ACM verplicht een
 * verkoper die reviews toont om te vertellen hoe hij controleert dat ze
 * van echte kopers komen, of negatieve reviews ook worden getoond, hoe
 * het gemiddelde tot stand komt, en of er een beloning tegenover staat.
 */

/**
 * Eén review.
 *
 * `overProduct` staat er alleen bij een review die over een ander
 * product gaat. Dezelfde kaart voor beide gevallen, zodat een
 * wijziging aan de opmaak niet aan één van de twee voorbijgaat - maar
 * met die regel erin is de kaart zelf te lezen zonder de kop erboven,
 * en dat is precies wat er moet gebeuren als iemand hem deelt of
 * doorstuurt.
 */
function ReviewKaart({ review: r, overProduct = false }: { review: ReviewRow; overProduct?: boolean }) {
  return (
    <article className="bg-white border border-[#E8E2D9] rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3 mb-2">
        <Sterren waarde={r.rating} />
        <time dateTime={r.createdAt.toISOString()} className="text-xs text-[#9CA3AF]">
          {r.createdAt.toLocaleDateString('nl-NL', { month: 'long', year: 'numeric' })}
        </time>
      </div>

      {overProduct && (
        <p className="text-xs text-[#6B7280] mb-3">
          Over{' '}
          <Link
            href={`/products/${r.productSlug}`}
            className="text-[#2C4A3E] font-medium underline underline-offset-2"
          >
            {r.productName}
          </Link>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-sm font-medium text-[#1A1A1A]">{r.name}</span>
        {r.verified && (
          <span className="bg-[#2C4A3E]/10 text-[#2C4A3E] text-[11px] px-2 py-0.5 rounded-full font-medium">
            Geverifieerde koper
          </span>
        )}
      </div>

      <p className="text-sm text-[#4B5563] leading-relaxed whitespace-pre-wrap">{r.text}</p>

      {r.photoUrl && r.photoConsent && (
        /* Geen next/image: de foto staat op Vercel Blob en is per
           review anders, dus optimaliseren levert hier niets op. */
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={r.photoUrl}
          alt={`Foto bij de review van ${r.name}`}
          loading="lazy"
          className="mt-4 max-h-60 rounded-xl border border-[#E8E2D9]"
        />
      )}
    </article>
  )
}

export default function ProductReviews({
  items,
  aantal,
  gemiddelde,
  elders = [],
}: {
  items: ReviewRow[]
  aantal: number
  gemiddelde: number
  /** Gepubliceerde reviews over andere producten, nieuwste eerst. */
  elders?: ReviewRow[]
}) {
  return (
    /* Het id is het doel van de link bij de prijs, zodat "1 review"
       daar naar deze sectie springt. */
    <section id="reviews" className="border-t border-[#E8E2D9] bg-[#FAFAF7] scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-2">Wat anderen ervan vinden</h2>

        {aantal === 0 ? (
          <p className="text-[#6B7280] text-sm leading-relaxed max-w-2xl">
            Er staan nog geen reviews bij dit product. Heb je het gekocht, dan krijg je{' '}
            {REVIEW_REQUEST_DAYS_AFTER_SHIPPING} dagen na verzending een mail met de vraag hoe het bevalt.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Sterren waarde={gemiddelde} grootte={20} />
              <span className="text-lg font-semibold text-[#1A1A1A]">
                {gemiddelde.toFixed(1).replace('.', ',')}
              </span>
              <span className="text-sm text-[#6B7280]">
                op basis van {aantal} {aantal === 1 ? 'review' : 'reviews'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {items.map((r) => (
                <ReviewKaart key={r.id} review={r} />
              ))}
            </div>
          </>
        )}

        {elders.length > 0 && (
          <div className={aantal === 0 ? 'mt-10' : 'mt-14'}>
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-1">
              {elders.length === 1 ? 'Een review over een ander product' : 'Reviews over andere producten'}
            </h3>
            <p className="text-sm text-[#6B7280] leading-relaxed max-w-2xl mb-6">
              {elders.length === 1 ? 'Deze review gaat' : 'Deze reviews gaan'} niet over dit product en
              {elders.length === 1 ? ' telt' : ' tellen'} niet mee in een gemiddelde hier. We tonen{' '}
              {elders.length === 1 ? 'hem' : 'ze'} zodat je ziet wat klanten van onze andere spullen vinden.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {elders.map((r) => (
                <ReviewKaart key={r.id} review={r} overProduct />
              ))}
            </div>
          </div>
        )}

        <div className="bg-white border border-[#E8E2D9] rounded-2xl p-5 sm:p-6 max-w-3xl mt-12">
          <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Hoe wij met reviews omgaan</h3>
          <ul className="text-sm text-[#6B7280] leading-relaxed space-y-2 list-disc pl-5">
            <li>
              <strong className="text-[#4B5563] font-medium">Alleen van echte kopers.</strong> Een review kan
              alleen worden achtergelaten via de persoonlijke link uit onze e-mail, of met een bestelnummer en
              het e-mailadres van die bestelling. We koppelen elke review aan een betaalde bestelling; lukt dat
              niet, dan slaan we hem niet op.
            </li>
            <li>
              <strong className="text-[#4B5563] font-medium">Ook kritische reviews.</strong> We plaatsen elke
              echte review, of die nu positief of negatief is. We weigeren alleen spam, scheldwoorden en
              berichten met persoonsgegevens erin.
            </li>
            <li>
              <strong className="text-[#4B5563] font-medium">Zo rekenen we het gemiddelde.</strong> Het is het
              rekenkundig gemiddelde van alle geplaatste reviews bij dit product, afgerond op één decimaal.
              Elke review telt even zwaar.
            </li>
            <li>
              <strong className="text-[#4B5563] font-medium">Reviews over andere producten.</strong> Zolang een
              product zelf nog weinig reviews heeft, tonen we er ook een over een ander artikel. Daar staat dan
              bij welk product het is, met een link erheen, en hij telt niet mee in het gemiddelde van het
              product dat je bekijkt. We kiezen de nieuwste en niet de best beoordeelde.
            </li>
            <li>
              <strong className="text-[#4B5563] font-medium">Over de maandelijkse actie.</strong> Wie een foto
              bij zijn review deelt, maakt kans op een pakket ter waarde van € 100. We kiezen op de foto en
              niet op het oordeel: een kritische review maakt evenveel kans.{' '}
              <Link href="/actievoorwaarden" className="text-[#2C4A3E] underline">
                Bekijk de actievoorwaarden
              </Link>
              .
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
