import { Star } from 'lucide-react'

/**
 * Een rij van vijf sterren.
 *
 * Staat los in een eigen bestand omdat hij op twee plekken nodig is: in
 * de reviewsectie onderaan de productpagina en in het infoblok bij de
 * prijs, en dat laatste is een client component. Geen hooks en geen
 * state, dus hij werkt aan beide kanten.
 *
 * Het cijfer gaat als tekst mee in het aria-label: een schermlezer
 * leest vijf losse iconen anders als niets voor.
 */
export default function Sterren({ waarde, grootte = 15 }: { waarde: number; grootte?: number }) {
  return (
    <span className="inline-flex" aria-label={`${waarde} van de 5 sterren`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={grootte}
          aria-hidden
          className={n <= Math.round(waarde) ? 'fill-[#C8745A] text-[#C8745A]' : 'text-[#DCD5C7]'}
        />
      ))}
    </span>
  )
}
