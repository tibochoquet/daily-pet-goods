'use client'

import { useState } from 'react'
import { formatPrice } from '@/lib/business'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ShoppingCart, Check, Play, Truck, RotateCcw, MessageCircle, Package, AlertTriangle, CalendarClock, ChevronLeft as Prev, ChevronRight as Next } from 'lucide-react'
import type { Product } from '@/lib/types'
import { useCart } from '@/components/cart/CartProvider'
import { useSizeMemory } from '@/components/shop/SizeMemory'
import { pricingFor } from '@/lib/sale'
import { sale, saleTierLabel } from '@/config/sale'
import SaleBadge from '@/components/sale/SaleBadge'
import Sterren from '@/components/shop/Sterren'
import type { ReviewSamenvatting, UitgelichteReview } from '@/lib/reviews'

type MediaItem =
  | { type: 'video'; src: string; alt: string }
  | { type: 'image'; src: string; alt: string }

/** Eén kleur van ditzelfde artikel; zie `colorSiblings` in lib/products.ts. */
export interface KleurKeuze {
  slug: string
  label: string
  swatch: string
}

/**
 * `saleActive` komt van de server (zie page.tsx) en wordt hier niet zelf
 * uitgerekend: de browserklok mag niet bepalen welke prijs er staat,
 * anders wijkt wat React rendert af van de HTML die de bezoeker kreeg.
 *
 * `preorderDatum` komt om dezelfde reden als kant-en-klare tekst binnen
 * ("4 december") in plaats van als datum. Is hij null, dan is dit een
 * gewoon product en belooft de pagina gewoon verzending vandaag.
 *
 * `review` is de regel bij de prijs. Die komt ook van de server, want de
 * reviews staan in de database; welk van de twee gevallen het is, is in
 * lib/reviews.ts beslist en niet hier.
 */
/** Eén ander ontwerp van hetzelfde artikel, voor het rijtje miniaturen. */
interface OntwerpKeuze {
  slug: string
  naam: string
  foto: string
}

export default function ProductDetailClient({
  product,
  saleActive,
  preorderDatum = null,
  kleuren = [],
  ontwerpen = [],
  bundelRegel = null,
  review = null,
  reviewUitgelicht = null,
}: {
  product: Product
  saleActive: boolean
  preorderDatum?: string | null
  kleuren?: KleurKeuze[]
  ontwerpen?: OntwerpKeuze[]
  bundelRegel?: string | null
  review?: ReviewSamenvatting | null
  reviewUitgelicht?: UitgelichteReview | null
}) {
  /**
   * Een foto die zelf al een witte rand heeft, krijgt een witte
   * achtergrond en wordt niet bijgesneden - zie de toelichting in
   * components/shop/ProductCard.tsx, waar de kaart hetzelfde doet.
   */
  const witteFoto = product.fotoAchtergrond === 'wit'
  const geheugen = useSizeMemory()
  /**
   * Begin op de maat die de bezoeker net koos, en anders op de eerste
   * maat die te bestellen is.
   *
   * Dat tweede is er omdat een product waarvan de kleinste maat
   * uitverkocht is anders meteen opent op "Tijdelijk uitverkocht", met
   * de prijs van een maat die de klant niet kan kopen - terwijl de
   * andere maten gewoon op voorraad liggen. Is er geen enkele te
   * bestellen, dan blijft het de eerste: dan is uitverkocht ook het
   * eerlijke beeld.
   *
   * Komt de bezoeker van dezelfde jas in een andere kleur, dan wint zijn
   * eigen keuze - ook als die maat hier uitverkocht is. De doorgestreepte
   * maat en de knop eronder vertellen dat dan; stilletjes een andere maat
   * tonen zou dat niet doen.
   */
  const [variantIndex, setVariantIndex] = useState(() => {
    const onthouden =
      geheugen?.keuze && product.color && geheugen.keuze.groep === product.color.group
        ? product.variants.findIndex((v) => v.label === geheugen.keuze?.maat)
        : -1
    if (onthouden !== -1) return onthouden
    const i = product.variants.findIndex((v) => (v.inStock ?? true) && v.price !== null)
    return i === -1 ? 0 : i
  })
  const variant = product.variants[variantIndex]
  const hasVariants = product.variants.length > 1
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const inStock = variant.inStock ?? true
  const pricing = pricingFor(variant.price, saleActive)
  // Nog geen prijs betekent: wel te zien, nog niet te bestellen. Dat is
  // iets anders dan uitverkocht, dus het krijgt ook een eigen tekst.
  const hasPrice = variant.price !== null
  const canOrder = inStock && hasPrice

  function handleAdd() {
    if (!canOrder || variant.price === null) return
    addItem({
      id: variant.id,
      name: product.name,
      variantLabel: variant.label,
      price: variant.price,
      image: variant.image,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const huidigeKleur = kleuren.find((k) => k.slug === product.slug)?.label ?? ''
  const images = variant.images && variant.images.length > 0 ? variant.images : [variant.image]
  /**
   * Alt-tekst per foto. Staat er een beschrijving in `imageAlts`, dan die;
   * anders de oude terugval. "foto 3" zegt een schermlezer niets, maar
   * het is nog altijd beter dan een lege alt.
   */
  const altVoor = (i: number) =>
    variant.imageAlts?.[i] ?? `${product.name} - ${variant.label} - foto ${i + 1}`
  const media: MediaItem[] = [
    ...(variant.video
      ? [{ type: 'video', src: variant.video, alt: `Video van ${product.name} - ${variant.label}` } as const]
      : []),
    ...images.map((src, i) => ({ type: 'image', src, alt: altVoor(i) }) as const),
  ]
  const [activeIndex, setActiveIndex] = useState(0)
  const active = media[Math.min(activeIndex, media.length - 1)]

  function selectVariant(i: number) {
    setVariantIndex(i)
    setActiveIndex(0)
    setAdded(false)
    // Zodat de andere kleur hierop opent in plaats van op maat één.
    if (product.color) {
      geheugen?.onthoudMaat({ groep: product.color.group, maat: product.variants[i].label })
    }
  }


  function prev() {
    setActiveIndex((i) => (i === 0 ? media.length - 1 : i - 1))
  }
  function next() {
    setActiveIndex((i) => (i === media.length - 1 ? 0 : i + 1))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">

      {/* Breadcrumb */}
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-sm text-[#6B7280] hover:text-[#2C4A3E] transition-colors mb-10"
      >
        <ChevronLeft size={14} />
        Terug naar producten
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

        {/* Gallery */}
        <div className="space-y-3">
          {/* Main media */}
          <div
            className={`relative aspect-square rounded-2xl overflow-hidden ${
              witteFoto ? 'bg-[#FAFAF7]' : 'bg-[#F3EDE3]'
            }`}
          >
            {active.type === 'video' ? (
              <video
                key={active.src}
                src={active.src}
                poster={variant.image}
                className="absolute inset-0 w-full h-full object-cover"
                controls
                loop
                muted
                playsInline
                autoPlay
              />
            ) : (
              <Image
                src={active.src}
                alt={active.alt}
                fill
                className={witteFoto ? 'object-contain' : 'object-cover'}
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            )}
            {media.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-sm transition-colors"
                  aria-label="Vorige"
                >
                  <Prev size={16} className="text-[#1A1A1A]" />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-sm transition-colors"
                  aria-label="Volgende"
                >
                  <Next size={16} className="text-[#1A1A1A]" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {media.length > 1 && (
            <div className="flex gap-2 flex-wrap">
              {media.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    i === activeIndex
                      ? 'border-[#2C4A3E]'
                      : 'border-[#E8E2D9] hover:border-[#C8745A]'
                  }`}
                >
                  {item.type === 'video' ? (
                    <>
                      <Image src={variant.image} alt={item.alt} fill className="object-cover" sizes="64px" />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Play size={18} className="text-white fill-white" />
                      </span>
                    </>
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className={witteFoto ? 'object-contain' : 'object-cover'}
                      sizes="64px"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C8745A] mb-3">
            Daily Pet Goods
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] leading-tight mb-4">
            {product.name}
          </h1>

          {/* De reviewregel. Bij `dit-product` is dit het cijfer van dit
              artikel en mag het er als zodanig staan. Bij
              `ander-product` is het dat juist niet: dan staat de
              productnaam in de regel zelf en zegt de regel eronder dat
              hier nog niets staat. Zonder die twee toevoegingen zouden
              vijf sterren onder deze titel een cijfer beloven dat dit
              product niet heeft. */}
          {review?.bron === 'dit-product' && (
            <a
              href="#reviews"
              className="group -mt-1 mb-4 inline-flex items-center gap-2 text-sm text-[#4B5563]"
            >
              <Sterren waarde={review.gemiddelde} grootte={16} />
              <span className="font-semibold text-[#1A1A1A]">
                {review.gemiddelde.toFixed(1).replace('.', ',')}
              </span>
              <span className="text-[#6B7280] underline-offset-4 group-hover:underline">
                {review.aantal} {review.aantal === 1 ? 'review' : 'reviews'}
              </span>
            </a>
          )}

          {review?.bron === 'ander-product' && (
            <div className="-mt-1 mb-4">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#4B5563]">
                <Sterren waarde={review.rating} grootte={16} />
                <span>
                  {review.rating === 5 ? 'Vijf sterren' : `${review.rating} sterren`} voor onze{' '}
                  <Link
                    href={`/products/${review.productSlug}`}
                    className="font-medium text-[#2C4A3E] underline underline-offset-4"
                  >
                    {review.productNaam}
                  </Link>
                </span>
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Bij dit product staat nog geen review.{' '}
                <a href="#reviews" className="underline underline-offset-2">
                  Lees die review
                </a>
              </p>
            </div>
          )}

          <p className="text-[#6B7280] leading-relaxed mb-8">{product.shortDescription}</p>

          <div className="mb-8">
            {pricing === null ? (
              <>
                <span className="text-3xl font-semibold text-[#1A1A1A]">Prijs volgt</span>
                <span className="block text-sm text-[#9CA3AF] mt-1">
                  Dit product staat er net op en is binnenkort te bestellen.
                </span>
              </>
            ) : pricing.active ? (
              <>
                <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="whitespace-nowrap text-3xl font-bold text-bf-red">
                    {formatPrice(pricing.current)}
                  </span>
                  <s className="whitespace-nowrap text-lg text-[#9CA3AF] decoration-[#9CA3AF]">
                    {formatPrice(pricing.base)}
                  </s>
                  <SaleBadge />
                  <span className="text-sm text-[#9CA3AF]">incl. verzending</span>
                </span>
                {/* Een nudge en geen kortingsclaim op dit product: de
                    20% hangt van de hele winkelwagen af, dus hij staat
                    hier als één rustige regel en niet als label naast de
                    prijs. De "Je bespaart"-pill die hier stond, is weg -
                    bij een bedrag van een paar euro leest zo'n pill als
                    weinig korting, terwijl de prijs ernaast het al
                    vertelt. */}
                <Link
                  href="/winkelwagen"
                  className="mt-3 inline-block text-sm text-[#2C4A3E] underline-offset-4 hover:underline"
                >
                  {sale.campaign}: {sale.tierDiscountPercent}% korting vanaf {saleTierLabel()} in je
                  winkelwagen
                </Link>
              </>
            ) : (
              <>
                <span className="text-3xl font-semibold text-[#1A1A1A]">
                  {formatPrice(pricing.current)}
                </span>
                <span className="text-sm text-[#9CA3AF] ml-2">incl. verzending</span>
              </>
            )}
            {/* De bundel staat direct onder de prijs, want daar wordt de
                prijs beoordeeld. Hij is geen keuze op deze pagina: er
                gaat één bord in de wagen, en de korting volgt zodra er
                een tweede bij ligt - van welk ontwerp dan ook. */}
            {bundelRegel && (
              <p className="mt-3 text-sm leading-relaxed text-[#2C4A3E]">
                <span className="font-semibold">{bundelRegel}</span>. Ook een hondenbord en een
                kattenbord door elkaar. De korting valt vanzelf in je winkelwagen.
              </p>
            )}
          </div>

          {/* Kleurkeuze. Elke kleur houdt zijn eigen pagina - en dus
              zijn eigen kaart in het overzicht, zijn eigen foto's en zijn
              eigen plek in de zoekresultaten. Dit rijtje is er zodat je
              er vanaf hier ook heen kunt, zonder terug te hoeven naar de
              lijst. */}
          {kleuren.length > 1 && (
            <div className="mb-6">
              <p className="mb-3 text-sm font-medium text-[#1A1A1A]">
                Kleur: <span className="font-normal text-[#6B7280]">{huidigeKleur}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {kleuren.map((kleur) => {
                  const actief = kleur.slug === product.slug
                  const inhoud = (
                    <>
                      <span
                        aria-hidden
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: kleur.swatch }}
                      />
                      {kleur.label}
                    </>
                  )
                  return actief ? (
                    <span
                      key={kleur.slug}
                      aria-current="true"
                      className="inline-flex items-center gap-2 rounded-full border border-[#2C4A3E] bg-[#2C4A3E] px-4 py-2.5 text-sm font-medium text-white"
                    >
                      {inhoud}
                    </span>
                  ) : (
                    <Link
                      key={kleur.slug}
                      href={`/products/${kleur.slug}`}
                      scroll={false}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E8E2D9] px-4 py-2.5 text-sm font-medium text-[#1A1A1A] transition-colors hover:border-[#2C4A3E]"
                    >
                      {inhoud}
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          {/* De andere ontwerpen van hetzelfde artikel. Boven de knop en
              niet onderaan de pagina: bij een bord dat in tientallen
              rassen bestaat, is "staat mijn ras erbij" de eerste vraag,
              en wie die vraag onderaan pas beantwoord ziet, is al weg.

              Allemaal in beeld en niet in een rij die opzij scrolt:
              zijwaarts slepen om te zien of jouw ras erbij staat, is
              precies het werk dat je een bezoeker niet wilt geven. De
              miniaturen zijn aparte kleine bestanden; zie het veld
              `miniatuur` in lib/types.ts. */}
          {ontwerpen.length > 0 && (
            <div className="mb-6">
              <p className="mb-3 text-sm font-medium text-[#1A1A1A]">
                Ook in{' '}
                <span className="font-normal text-[#6B7280]">
                  {ontwerpen.length} {ontwerpen.length === 1 ? 'ander ontwerp' : 'andere ontwerpen'}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {ontwerpen.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/products/${o.slug}`}
                    title={o.naam}
                    className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#E8E2D9] bg-[#FAFAF7] transition-colors hover:border-[#2C4A3E] sm:h-14 sm:w-14"
                  >
                    <Image src={o.foto} alt={o.naam} fill className="object-contain" sizes="56px" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Variant selector */}
          {hasVariants && (
            <div className="mb-8">
              <p className="text-sm font-medium text-[#1A1A1A] mb-3">
                {product.variantTitle ?? 'Kies een optie'}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => {
                  /* Een uitverkochte maat blijft aanklikbaar: de foto's en
                     de specs van die maat zijn er nog, en de knop eronder
                     vertelt waarom er niets te bestellen valt. Doorstreept
                     en grijs, zodat het te zien is vóór de klik in plaats
                     van erna. De aria-label zegt het er hardop bij: een
                     streep door een woord is voor een schermlezer niets. */
                  const uitverkocht = !(v.inStock ?? true)
                  return (
                    <button
                      key={v.id}
                      onClick={() => selectVariant(i)}
                      aria-label={uitverkocht ? `${v.label}, tijdelijk uitverkocht` : undefined}
                      className={`px-4 py-2.5 rounded-full border text-sm font-medium transition-colors ${
                        i === variantIndex
                          ? 'border-[#2C4A3E] bg-[#2C4A3E] text-white'
                          : uitverkocht
                            ? 'border-[#E8E2D9] text-[#6B7280] hover:border-[#9CA3AF]'
                            : 'border-[#E8E2D9] text-[#1A1A1A] hover:border-[#2C4A3E]'
                      }`}
                    >
                      {uitverkocht ? <s className="decoration-1">{v.label}</s> : v.label}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Pre-order: wel te bestellen, nog niet te verzenden. Direct
              boven de knop, want dit is wat iemand moet weten vóór hij
              hem indrukt - en niet pas in de bevestigingsmail. Bij een
              uitverkochte maat blijft hij weg: dan is "verzonden vanaf"
              een belofte over iets wat je niet kunt bestellen. */}
          {preorderDatum && canOrder && (
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#E8D9C8] bg-[#FBF6EE] p-4">
              <CalendarClock size={16} className="mt-0.5 shrink-0 text-[#C8745A]" />
              <p className="text-sm leading-relaxed text-[#4B5563]">
                <span className="font-semibold text-[#1A1A1A]">Pre-order.</span> Je rekent nu af en
                wij verzenden vanaf {preorderDatum}. Gratis verzending en 14 dagen bedenktijd
                gelden gewoon.
              </p>
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAdd}
            disabled={!canOrder}
            /* Dezelfde terracotta huisstijlknop, met en zonder actie.
               Het rood van de actie zit op de prijs erboven; de knop ook
               rood maken zou het rood van een signaal in een tweede
               huisstijlkleur veranderen. */
            className={`flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-sm transition-all duration-200 mb-10 ${
              !canOrder
                ? 'bg-[#E8E2D9] text-[#9CA3AF] cursor-not-allowed'
                : added
                  ? 'bg-[#2C4A3E] text-white'
                  : 'bg-[#C8745A] text-white hover:bg-[#A85E45]'
            }`}
          >
            {!hasPrice ? (
              'Binnenkort te bestellen'
            ) : !inStock ? (
              'Tijdelijk uitverkocht'
            ) : added ? (
              <>
                <Check size={16} />
                Toegevoegd aan winkelwagen
              </>
            ) : preorderDatum ? (
              <>
                <CalendarClock size={16} />
                Nu pre-orderen
              </>
            ) : (
              <>
                <ShoppingCart size={16} />
                In winkelwagen
              </>
            )}
          </button>

          {/* Trust signals - delivery, returns, payment, human contact.
              Belongs here, on the product page, not only at checkout: a
              first-time visitor deciding whether to trust an unfamiliar
              shop over a marketplace needs this before adding to cart. */}
          <div className="mb-10 space-y-3 border-t border-b border-[#E8E2D9] py-6">
            <div className="flex items-start gap-2.5 text-sm text-[#4B5563]">
              <Truck size={16} className="mt-0.5 shrink-0 text-[#2C4A3E]" />
              {/* Bij een pre-order zou "dezelfde dag verzonden" een
                  belofte zijn die we niet waarmaken, dus staat daar de
                  datum. */}
              <span>
                Gratis verzending met DHL of DPD binnen NL &amp; BE.{' '}
                {preorderDatum
                  ? `Dit is een pre-order: je bestelling gaat vanaf ${preorderDatum} de deur uit.`
                  : 'Op werkdagen voor 15:00 besteld, dezelfde dag verzonden.'}
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#4B5563]">
              <RotateCcw size={16} className="mt-0.5 shrink-0 text-[#2C4A3E]" />
              <span>
                14 dagen bedenktijd.{' '}
                <Link href="/retourneren" className="text-[#2C4A3E] hover:underline">
                  Bekijk ons retourbeleid
                </Link>
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#4B5563]">
              <MessageCircle size={16} className="mt-0.5 shrink-0 text-[#2C4A3E]" />
              <span>
                Vraag over dit product?{' '}
                <Link href="/contact" className="text-[#2C4A3E] hover:underline">
                  Neem contact op
                </Link>
              </span>
            </div>
            <p className="text-xs text-[#9CA3AF] pt-1">
              Betalen via iDEAL, creditcard, Bancontact, Klarna en meer.
            </p>
          </div>

          {/* De review zelf, en niet alleen sterren.
              Hij staat hier en niet alleen onderaan de pagina, omdat
              daar niemand komt: dit is de laatste plek voordat iemand
              besluit of hij op de knop drukt. De tekst is op vier
              regels afgekapt zodat het blok de pagina niet overneemt;
              de hele review staat onderaan. */}
          {reviewUitgelicht && (
            <div className="mb-10 rounded-2xl border border-[#E8E2D9] bg-[#F3EDE3] p-5">
              <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <Sterren waarde={reviewUitgelicht.rating} grootte={17} />
                {reviewUitgelicht.geverifieerd && (
                  <span className="rounded-full bg-[#2C4A3E]/10 px-2 py-0.5 text-[11px] font-medium text-[#2C4A3E]">
                    Geverifieerde koper
                  </span>
                )}
              </div>

              <p className="font-serif text-[15px] leading-relaxed text-[#1A1A1A] line-clamp-4">
                &ldquo;{reviewUitgelicht.tekst}&rdquo;
              </p>

              <p className="mt-3 text-xs text-[#6B7280]">
                {reviewUitgelicht.naam} &middot; {reviewUitgelicht.datum}
                {reviewUitgelicht.overProduct && (
                  <>
                    {' '}
                    &middot; over onze{' '}
                    <Link
                      href={`/products/${reviewUitgelicht.overProduct.slug}`}
                      className="font-medium text-[#2C4A3E] underline underline-offset-2"
                    >
                      {reviewUitgelicht.overProduct.naam}
                    </Link>
                  </>
                )}
              </p>

              <a
                href="#reviews"
                className="mt-3 inline-block text-xs font-medium text-[#2C4A3E] underline underline-offset-4"
              >
                {reviewUitgelicht.overProduct ? 'Lees de hele review' : 'Lees alle reviews'}
              </a>
            </div>
          )}

          {/* Description */}
          <div className="mb-8 pt-8 border-t border-[#E8E2D9]">
            <p className="text-[#4B5563] leading-relaxed text-sm">{product.description}</p>
          </div>

          {/* Bullets */}
          {product.features && product.features.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold text-[#1A1A1A] text-sm mb-3">Voordelen</h3>
              <ul className="space-y-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-[#2C4A3E]/10 flex items-center justify-center flex-shrink-0">
                      <Check size={9} className="text-[#2C4A3E]" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Uitleg in losse kopjes, voor producten die meer vragen dan
              een rijtje voordelen: waar past het, hoe laad je het op,
              hoe vervang je de batterij. */}
          {product.sections?.map((sectie) => (
            <div key={sectie.title} className="mb-8">
              <h3 className="font-semibold text-[#1A1A1A] text-sm mb-3">{sectie.title}</h3>
              {sectie.body && (
                <p className="text-sm text-[#4B5563] leading-relaxed mb-3 last:mb-0">{sectie.body}</p>
              )}
              {sectie.items && sectie.items.length > 0 && (
                sectie.ordered ? (
                  <ol className="space-y-2">
                    {sectie.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#2C4A3E]/10 text-[#2C4A3E] text-[10px] font-semibold flex items-center justify-center flex-shrink-0">
                          {i + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="space-y-2">
                    {sectie.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#2C4A3E]/10 flex items-center justify-center flex-shrink-0">
                          <Check size={9} className="text-[#2C4A3E]" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          ))}

          {/* Specs */}
          {variant.specs && Object.keys(variant.specs).length > 0 && (
            <div>
              <h3 className="font-semibold text-[#1A1A1A] text-sm mb-3">Specificaties</h3>
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(variant.specs).map(([key, val]) => (
                    <tr key={key} className="border-t border-[#F3EDE3]">
                      <td className="py-2.5 pr-4 text-[#6B7280] font-medium w-1/2">{key}</td>
                      <td className="py-2.5 text-[#1A1A1A]">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Wat er in de doos zit, en net zo belangrijk: wat niet. Een
              klant die een riem of een adapter verwacht die er niet bij
              zit, stuurt het pakket terug. */}
          {product.included && product.included.length > 0 && (
            <div className="mt-8">
              <h3 className="font-semibold text-[#1A1A1A] text-sm mb-3">Inhoud van de verpakking</h3>
              <ul className="space-y-2">
                {product.included.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                    <Package size={14} className="mt-0.5 shrink-0 text-[#2C4A3E]" />
                    {item}
                  </li>
                ))}
              </ul>
              {product.notIncluded && (
                <p className="text-sm text-[#6B7280] mt-3">
                  <span className="font-medium text-[#4B5563]">Niet inbegrepen:</span>{' '}
                  {product.notIncluded}
                </p>
              )}
            </div>
          )}

          {product.safetyNote && (
            <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-[#E8D9C8] bg-[#FBF6EE] p-4">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#C8745A]" />
              <p className="text-sm text-[#4B5563] leading-relaxed">{product.safetyNote}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
