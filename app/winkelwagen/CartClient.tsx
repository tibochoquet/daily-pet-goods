'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag, X } from 'lucide-react'
import { useCart } from '@/components/cart/CartProvider'
import { btwAmount, formatPrice } from '@/lib/business'
import { sale, saleTierLabel } from '@/config/sale'
import { discountCentsAt, saleCartTotals, saleDiscountLabel, toCents } from '@/lib/sale'
import CartTierProgress, { type TierSuggestie } from '@/components/sale/CartTierProgress'
import { bundelAanbieding, bundelKorting, bundelLabel } from '@/lib/bordenBundel'

/**
 * Variant-id's die pas later verzonden worden, met de datum erbij. Komt
 * van de server (zie page.tsx), want de winkelwagen zelf bewaart alleen
 * wat de klant erin legde.
 */
export type Preorders = Record<string, { datum: string; label: string }>

interface AppliedDiscount {
  code: string
  label: string
  percentOff: number
  eligibleSubtotal: number
  amountOff: number
}

/**
 * `saleActive` komt van de server (zie page.tsx). De browser bepaalt dit
 * niet zelf: dan zou een verkeerd gezette klok korting kunnen tonen die
 * de checkout daarna weigert.
 */
export default function CartClient({
  saleActive,
  tierSuggesties,
  preorders = {},
  bundelIds = [],
  geldigeIds = [],
}: {
  saleActive: boolean
  tierSuggesties: TierSuggestie[]
  preorders?: Preorders
  /**
   * De variant-id's waarop de bundelkorting geldt. Komt van de server
   * (zie page.tsx), want de winkelwagen bewaart alleen id, naam, prijs
   * en foto - of iets een bord is, weet hij niet.
   */
  bundelIds?: string[]
  /**
   * Alle variant-id's die op dit moment te bestellen zijn. Komt van de
   * server (zie page.tsx).
   */
  geldigeIds?: string[]
}) {
  const { items, removeItem, setQuantity, discountCode, setDiscountCode } = useCart()

  /**
   * Regels die niet meer te bestellen zijn.
   *
   * De winkelwagen staat in de browser van de bezoeker en blijft daar
   * maanden staan. Gaat er intussen een product uit het assortiment, dan
   * verwijst zo'n regel naar een variant die niet meer bestaat - en
   * weigert de checkout de hele bestelling, met een melding waar de
   * klant niets aan heeft en zonder dat hij ziet welke regel het is.
   *
   * Ze worden hier niet stilletjes weggegooid: wat de klant erin heeft
   * gelegd blijft staan, met een melding en de prullenbak ernaast. Ze
   * tellen alleen niet meer mee in de bedragen en gaan niet mee naar de
   * checkout, zodat de rest van de winkelwagen gewoon afgerekend kan
   * worden.
   *
   * De lege lijst is een vangnet: zou `geldigeIds` ooit leeg
   * binnenkomen, dan is dat eerder een fout aan onze kant dan een
   * winkelwagen vol vervallen producten, en dan mag dit niets doen.
   */
  const vervallen = new Set(
    geldigeIds.length === 0 ? [] : items.filter((i) => !geldigeIds.includes(i.id)).map((i) => i.id)
  )
  const geldigeItems = items.filter((i) => !vervallen.has(i.id))
  const subtotal = geldigeItems.reduce((som, i) => som + i.price * i.quantity, 0)

  /**
   * De actiekorting en de bundelkorting over deze winkelwagen.
   *
   * Allebei met de functies uit lib/ - dezelfde die de checkout aan de
   * serverkant gebruikt, via lib/saleCart.ts en lib/bordenBundelCart.ts.
   * Dat is wat garandeert dat het bedrag in dit overzicht gelijk is aan
   * wat Stripe straks int.
   */
  const totals = saleCartTotals(
    geldigeItems.map((i) => ({ price: i.price, quantity: i.quantity })),
    saleActive
  )
  const bundel = bundelKorting(
    geldigeItems
      .filter((i) => bundelIds.includes(i.id))
      .map((i) => ({ price: i.price, quantity: i.quantity }))
  )
  /**
   * Eén automatische korting, en dat is de gunstigste van de twee -
   * exact de regel die app/api/checkout/route.ts ook aanhoudt. Stripe
   * accepteert één coupon per sessie, dus ze optellen zou betekenen dat
   * de borden twee keer korting krijgen.
   */
  const saleAmountOff = totals.amountOff
  const saleWint = saleActive && saleAmountOff > 0 && saleAmountOff >= bundel.amountOff
  const bundelWint = bundel.amountOff > 0 && !saleWint
  const automatischeKorting = saleWint ? saleAmountOff : bundelWint ? bundel.amountOff : 0
  const [checkingOut, setCheckingOut] = useState(false)
  const [error, setError] = useState('')

  const [codeInput, setCodeInput] = useState('')
  const [discount, setDiscount] = useState<AppliedDiscount | null>(null)
  const [discountError, setDiscountError] = useState('')
  const [applying, setApplying] = useState(false)

  const cartLines = geldigeItems.map((i) => ({ id: i.id, quantity: i.quantity }))
  const cartKey = JSON.stringify(cartLines)

  /**
   * Re-validates the stored code against the current cart on every cart
   * change. This is what makes the discount lapse by itself when the last
   * jacket is removed - the amount is never carried over from a previous
   * cart state, it's always what the server says about the cart as it is
   * right now.
   */
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const lines = JSON.parse(cartKey) as { id: string; quantity: number }[]
      // Geldt er al een automatische korting - de actie of de bundel -
      // dan wordt een code niet toegepast. Niet eens navragen: de server
      // zou een nette weigering terugsturen, maar die zou hier als
      // foutmelding verschijnen voor een code die de klant dagen eerder
      // heeft ingevuld.
      if (automatischeKorting > 0 || !discountCode || lines.length === 0) {
        if (!cancelled) setDiscount(null)
        return
      }
      try {
        const res = await fetch('/api/discount/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: discountCode, items: lines }),
        })
        const data = await res.json()
        if (cancelled) return
        if (res.ok && data.ok) {
          setDiscount(data.discount)
          setDiscountError('')
        } else {
          setDiscount(null)
          setDiscountError(data.error || '')
        }
      } catch {
        if (!cancelled) setDiscount(null)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [discountCode, cartKey, automatischeKorting])

  const applyCode = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      if (!codeInput.trim()) return
      setApplying(true)
      setDiscountError('')
      try {
        const res = await fetch('/api/discount/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code: codeInput,
            items: cartLines,
            // Present only when a code is already applied, so the server
            // can refuse the second one with the right message.
            activeCode: discountCode ?? undefined,
          }),
        })
        const data = await res.json()
        if (res.ok && data.ok) {
          setDiscountCode(data.discount.code)
          setDiscount(data.discount)
          setCodeInput('')
          setDiscountError('')
        } else {
          setDiscountError(data.error || 'Deze kortingscode bestaat niet.')
        }
      } catch {
        setDiscountError('Er ging iets mis. Probeer het opnieuw.')
      } finally {
        setApplying(false)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [codeInput, cartKey, discountCode, setDiscountCode]
  )

  function clearCode() {
    setDiscountCode(null)
    setDiscount(null)
    setDiscountError('')
  }

  // Only ever trust a confirmed amount that still belongs to the code
  // currently in the cart, so a cleared code can't briefly keep
  // discounting during the render before the effect catches up.
  const activeDiscount =
    automatischeKorting === 0 && discountCode && discount?.code === discountCode ? discount : null

  const total = Math.max(0, subtotal - automatischeKorting - (activeDiscount?.amountOff ?? 0))

  /**
   * De laatste verzenddatum in deze winkelwagen, of null.
   *
   * De laatste en niet de eerste: we sturen een bestelling in één keer,
   * dus hij ligt klaar zodra het traagste artikel er is. Dat eerder
   * beloven zou betekenen dat de klant op de verkeerde dag staat te
   * wachten.
   */
  const preorderRegels = items
    .map((i) => preorders[i.id])
    .filter((r): r is Preorders[string] => r !== undefined)
  const preorder =
    preorderRegels.length > 0
      ? preorderRegels.reduce((a, b) =>
          new Date(a.datum).getTime() >= new Date(b.datum).getTime() ? a : b
        )
      : null
  const allesPreorder = preorderRegels.length === items.length

  /**
   * Regeltotaal in centen, zodat drie keer 35,99 niet 107,97000000001
   * wordt.
   *
   * Tegen het percentage dat op déze winkelwagen geldt en niet altijd
   * tegen het basispercentage. Anders tellen de regels op tot iets
   * anders dan het totaal in het overzicht, en dan staat er op deze
   * pagina geen bedrag meer waarvan de klant kan zien dat het klopt.
   */
  function regelTotaalCenten(prijs: number, aantal: number): number {
    const basis = toCents(prijs)
    return (totals.active ? basis - discountCentsAt(basis, totals.percent) : basis) * aantal
  }

  async function handleCheckout() {
    setCheckingOut(true)
    setError('')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartLines,
          discountCode: activeDiscount ? discountCode : undefined,
          // Wat deze pagina aan de klant heeft getoond. De server
          // vergelijkt het met zijn eigen klok en weigert de sessie als
          // het niet meer klopt - zie app/api/checkout/route.ts. Zo kan
          // een tabblad dat sinds voor de einddatum openstaat geen
          // actieprijs meer afrekenen, en krijgt de klant een duidelijke
          // melding in plaats van een ander bedrag bij Stripe.
          saleShown: saleActive,
        }),
      })
      const data = await res.json().catch(() => ({}))
      // 409 en 503 zijn de statuscodes waarmee deze route een melding
      // stuurt die voor de klant bedoeld is: uitverkocht, nog niet te
      // bestellen of een actie die net is afgelopen (409), of een winkel
      // die zelf niet kan afrekenen (503). Die tekst hoort hij te lezen
      // in plaats van de algemene "er ging iets mis". Bij 503 is
      // "probeer het opnieuw" bovendien misleidend: dat levert hetzelfde
      // op tot er aan onze kant iets veranderd is.
      if ((res.status === 409 || res.status === 503) && typeof data.error === 'string') {
        setError(data.error)
        setCheckingOut(false)
        return
      }
      if (!res.ok || !data.url) throw new Error('Checkout mislukt')
      window.location.href = data.url
    } catch {
      setError('Er ging iets mis bij het starten van de betaling. Probeer het opnieuw.')
      setCheckingOut(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <ShoppingBag size={48} className="mx-auto text-[#C8B89A] mb-6" />
        <h1 className="font-serif text-2xl font-semibold text-[#1A1A1A] mb-3">
          Je winkelwagen is leeg
        </h1>
        <p className="text-[#6B7280] mb-8">
          Voeg producten toe om te beginnen.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-[#2C4A3E] text-white font-medium px-6 py-3 rounded-full hover:bg-[#3D6456] transition-colors"
        >
          <ShoppingBag size={16} />
          Nu shoppen
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] mb-8">
        Winkelwagen
      </h1>

      {/* Bovenaan en niet naast het overzicht: dit is het eerste wat je
          op deze pagina kunt doen om voordeliger uit te zijn, en op een
          telefoon staat de rechterkolom pas onder de hele productlijst. */}
      <CartTierProgress saleActive={saleActive} suggestions={tierSuggesties} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 bg-white border border-[#E8E2D9] rounded-2xl p-4"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F3EDE3] flex-shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-[#1A1A1A] text-sm leading-snug line-clamp-2 mb-0.5">
                  {item.name}
                </h3>
                <p className="text-xs text-[#9CA3AF] mb-3">
                  {item.variantLabel}
                  {vervallen.has(item.id) ? (
                    <span className="block font-medium text-[#C8745A]">
                      Niet meer te bestellen. Haal dit product weg om af te rekenen.
                    </span>
                  ) : (
                    preorders[item.id] && (
                      <span className="block text-[#6B7280]">
                        Pre-order &middot; verzonden vanaf {preorders[item.id].label}
                      </span>
                    )
                  )}
                </p>

                {/* flex-wrap: met twee prijzen naast elkaar passen de
                    aantalknoppen en het bedrag op een 320px-telefoon niet
                    meer op één regel, en dan werd de stepper platgedrukt.
                    Nu zakt het bedrag naar een eigen regel, rechts
                    uitgelijnd via ml-auto. */}
                <div className="flex flex-wrap items-center justify-between gap-y-2">
                  {/* Quantity */}
                  <div className="flex shrink-0 items-center border border-[#E8E2D9] rounded-full overflow-hidden">
                    <button
                      onClick={() => setQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#1A1A1A] hover:bg-[#F3EDE3] transition-colors"
                      aria-label="Aantal verlagen"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-[#1A1A1A]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#1A1A1A] hover:bg-[#F3EDE3] transition-colors"
                      aria-label="Aantal verhogen"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  <div className="ml-auto flex shrink-0 items-center gap-3">
                    <span className="text-sm text-[#1A1A1A]">
                      {/* whitespace-nowrap per bedrag: formatPrice zet een
                          gewone spatie tussen het euroteken en het getal,
                          en met twee prijzen naast elkaar brak de regel
                          precies daar - "€ 79,98 €" met "71,98" eronder.
                          Afbreken mag wel tússen de twee prijzen. */}
                      {saleActive && (
                        <s className="whitespace-nowrap text-[#9CA3AF] decoration-[#9CA3AF] mr-1.5">
                          {formatPrice(item.price * item.quantity)}
                        </s>
                      )}
                      <span
                        className={`whitespace-nowrap font-bold ${saleActive ? 'text-bf-red' : ''}`}
                      >
                        {formatPrice(regelTotaalCenten(item.price, item.quantity) / 100)}
                      </span>
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#C8745A] hover:text-[#A85E45] transition-colors"
                      aria-label="Verwijderen"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#E8E2D9] rounded-2xl p-6 sticky top-24">
            <h2 className="font-serif font-semibold text-[#1A1A1A] text-lg mb-5">
              Overzicht
            </h2>

            <div className="space-y-3 text-sm mb-5">
              <div className="flex justify-between text-[#6B7280]">
                <span>Subtotaal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {saleWint && (
                /* Met het percentage dat echt is toegepast, en met
                   exact hetzelfde label als de kortingsregel op de
                   betaalpagina van Stripe - zie saleDiscountLabel. */
                <div className="flex items-center justify-between gap-2 text-bf-red">
                  <span>{saleDiscountLabel(totals.percent)}</span>
                  <span className="whitespace-nowrap font-bold">
                    &minus; {formatPrice(saleAmountOff)}
                  </span>
                </div>
              )}
              {bundelWint && (
                /* Zelfde label als op de betaalpagina van Stripe en in
                   de bestelmail - zie bundelLabel. */
                <div className="flex items-center justify-between gap-2 text-[#2C4A3E]">
                  <span>{bundelLabel(bundel.bundels)}</span>
                  <span className="whitespace-nowrap font-medium">
                    &minus; {formatPrice(bundel.amountOff)}
                  </span>
                </div>
              )}
              {/* Eén bord te weinig voor een bundel is precies het moment
                  om het te zeggen: hier staat het bedrag, en de klant kan
                  nog terug. Niet tijdens de actie, want dan geldt de
                  actiekorting en zou dit een korting beloven die hij niet
                  krijgt. */}
              {!saleWint && bundel.nogNodig > 0 && bundel.aantal > 0 && (
                <p className="text-xs leading-relaxed text-[#2C4A3E]">
                  Nog {bundel.nogNodig} bord erbij en je betaalt {bundelAanbieding()}. Een hondenbord
                  en een kattenbord door elkaar mag ook.
                </p>
              )}
              {activeDiscount && (
                <div className="flex justify-between text-[#2C4A3E]">
                  <span className="flex items-center gap-1.5">
                    Korting ({activeDiscount.code})
                    <button
                      type="button"
                      onClick={clearCode}
                      className="text-[#9CA3AF] hover:text-[#C8745A] transition-colors"
                      aria-label="Kortingscode verwijderen"
                    >
                      <X size={13} />
                    </button>
                  </span>
                  <span className="font-medium">&minus; {formatPrice(activeDiscount.amountOff)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B7280]">
                <span>Verzending (NL &amp; BE)</span>
                <span className="text-[#2C4A3E] font-medium">Gratis</span>
              </div>
              <div className="border-t border-[#E8E2D9] pt-3 flex justify-between font-bold text-[#1A1A1A] text-lg">
                <span>Totaal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="text-xs text-[#9CA3AF]">Inclusief {formatPrice(btwAmount(total))} btw (21%)</p>
            </div>

            {/* Discount code */}
            <div className="mb-5 pb-5 border-b border-[#E8E2D9]">
              {saleActive ? (
                /* Geen invoerveld tijdens de actie: de korting staat er
                   al op en een code is niet te combineren. Een veld dat
                   elke code weigert, is onvriendelijker dan geen veld. */
                <p className="rounded-xl bg-[#2C4A3E]/[0.06] px-3.5 py-3 text-xs leading-relaxed text-[#4B5563]">
                  <span className="font-bold text-[#1A1A1A]">{sale.campaign}-korting toegepast</span>:{' '}
                  {totals.percent}% op je hele bestelling.
                  {!totals.tierReached && (
                    <>
                      {' '}
                      Vanaf {saleTierLabel()} wordt dat {sale.tierDiscountPercent}%.
                    </>
                  )}{' '}
                  Een kortingscode kun je er niet bij gebruiken.
                </p>
              ) : activeDiscount ? (
                <p className="text-xs text-[#2C4A3E]">
                  Kortingscode <span className="font-semibold">{activeDiscount.code}</span> toegepast: {activeDiscount.label}.
                </p>
              ) : (
                <form onSubmit={applyCode} className="flex gap-2">
                  <input
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Kortingscode"
                    aria-label="Kortingscode"
                    className="flex-1 min-w-0 bg-white border border-[#E8E2D9] rounded-full px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2C4A3E] transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={applying || !codeInput.trim()}
                    className="shrink-0 border border-[#2C4A3E] text-[#2C4A3E] text-sm font-medium px-4 py-2.5 rounded-full hover:bg-[#2C4A3E] hover:text-white transition-colors disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#2C4A3E]"
                  >
                    {applying ? '…' : 'Toepassen'}
                  </button>
                </form>
              )}
              {discountError && <p className="text-xs text-[#C8745A] mt-2">{discountError}</p>}
            </div>

            {/* Direct boven de knop, want dit is de laatste plek waar de
                klant het leest voordat hij betaalt. Staat er ook nog iets
                anders in de winkelwagen, dan is de datum het belangrijkste
                nieuws: die bepaalt wanneer het hele pakket weggaat. */}
            {preorder && (
              <p className="mb-4 rounded-xl bg-[#FBF6EE] px-3.5 py-3 text-xs leading-relaxed text-[#4B5563]">
                <span className="font-bold text-[#1A1A1A]">Pre-order</span>
                {allesPreorder
                  ? `: we verzenden je bestelling vanaf ${preorder.label}.`
                  : ` in je winkelwagen: we sturen je bestelling in één keer, vanaf ${preorder.label}.`}
              </p>
            )}

            <p className="text-xs text-[#6B7280] mb-4">
              Betalen via iDEAL, creditcard, Bancontact, Klarna en meer.
            </p>

            {error && <p className="text-xs text-[#C8745A] mb-3">{error}</p>}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={checkingOut || cartLines.length === 0}
              className="block w-full rounded-full bg-[#C8745A] py-3.5 text-center font-semibold text-white transition-colors hover:bg-[#A85E45] disabled:opacity-60"
            >
              {checkingOut ? 'Bezig...' : 'Doorgaan naar betalen'}
            </button>

            <p className="text-xs text-[#6B7280] text-center mt-3">
              Je hebt 14 dagen bedenktijd.{' '}
              <Link href="/retourneren" className="text-[#2C4A3E] hover:underline">
                Bekijk ons retourbeleid
              </Link>
            </p>

            <Link
              href="/shop"
              className="block w-full text-center text-sm text-[#6B7280] hover:text-[#2C4A3E] transition-colors mt-4"
            >
              Verder shoppen
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
