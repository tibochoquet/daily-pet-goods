'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X, ShoppingBag, ShoppingCart, ChevronDown } from 'lucide-react'
import { useCart } from '@/components/cart/CartProvider'

const shopCategories = [
  {
    href: '/honden',
    label: 'Honden',
    subLinks: [
      { href: '/honden#hondenbakken', label: 'Hondenbakken' },
      { href: '/honden#hondenmanden', label: 'Hondenmanden' },
      { href: '/honden#onderweg', label: 'Onderweg met je hond' },
      { href: '/honden#zwembaden', label: 'Zomerartikelen' },
      { href: '/honden#uitlaten', label: 'Uitlaten & wandelen' },
      { href: '/honden#hondenkleding', label: 'Hondenkleding' },
      { href: '/honden#verzorging', label: 'Verzorging' },
      { href: '/honden#wandborden', label: 'Metalen wandborden' },
    ],
  },
  {
    href: '/katten',
    label: 'Katten',
    subLinks: [
      { href: '/katten#kattenbakken', label: 'Kattenbakken' },
      { href: '/katten#koelmatten', label: 'Zomerartikelen' },
      { href: '/katten#kattenkleding', label: 'Kattenkleding' },
      { href: '/katten#spelen', label: 'Spelen & rusten' },
      { href: '/katten#vervoer', label: 'Vervoer & draagtassen' },
      { href: '/katten#verzorging', label: 'Verzorging' },
      { href: '/katten#wandborden', label: 'Metalen wandborden' },
    ],
  },
]

const navLinks = [
  { href: '/about', label: 'Over ons' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/mijn-bestelling', label: 'Mijn bestelling' },
]

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState<string | null>(null)
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF7]/95 backdrop-blur-sm border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/assets/logo/icon-twotone-transparent.png"
              alt=""
              width={36}
              height={36}
              className="h-8 w-8 md:h-9 md:w-9 object-contain"
              priority
            />
            <span className="text-xl md:text-2xl font-serif font-semibold text-[#2C4A3E] tracking-tight">
              Daily Pet Goods
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {/* Shop dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-medium text-[#1A1A1A] hover:text-[#2C4A3E] transition-colors">
                Shop
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${shopOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {shopOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                  <div className="bg-white border border-[#E8E2D9] rounded-xl shadow-lg p-5 w-[440px] grid grid-cols-2 gap-6">
                    {shopCategories.map((category) => (
                      <div key={category.href}>
                        <Link
                          href={category.href}
                          className="block text-sm font-semibold text-[#1A1A1A] hover:text-[#2C4A3E] transition-colors mb-2.5"
                        >
                          {category.label}
                        </Link>
                        <ul className="space-y-1.5">
                          {category.subLinks.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                className="block text-sm text-[#6B7280] hover:text-[#2C4A3E] transition-colors"
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="col-span-2 pt-3 border-t border-[#E8E2D9]">
                      <Link href="/shop" className="text-sm font-medium text-[#2C4A3E] hover:underline">
                        Alle producten
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1A1A1A] hover:text-[#2C4A3E] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Cart icon */}
            <Link
              href="/winkelwagen"
              className="relative p-2 text-[#1A1A1A] hover:text-[#2C4A3E] transition-colors"
              aria-label={`Winkelwagen${itemCount > 0 ? `, ${itemCount} artikel${itemCount !== 1 ? 'en' : ''}` : ''}`}
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-[#C8745A] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-2 bg-[#2C4A3E] text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-[#3D6456] transition-colors"
            >
              <ShoppingBag size={14} />
              Nu shoppen
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-[#1A1A1A] hover:text-[#2C4A3E]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu openen/sluiten"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E8E2D9] bg-white">
          <div className="px-4 py-4 space-y-1">
            <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider px-3 py-2">
              Shop
            </p>
            {shopCategories.map((category) => {
              const isOpen = mobileCategoryOpen === category.href
              return (
                <div key={category.href}>
                  <div className="flex items-center">
                    <Link
                      href={category.href}
                      className="flex-1 block px-3 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#F3EDE3] hover:text-[#2C4A3E] rounded-lg transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {category.label}
                    </Link>
                    <button
                      onClick={() => setMobileCategoryOpen(isOpen ? null : category.href)}
                      className="p-2.5 text-[#6B7280] hover:text-[#2C4A3E]"
                      aria-label={`${category.label} categorieën ${isOpen ? 'inklappen' : 'uitklappen'}`}
                      aria-expanded={isOpen}
                    >
                      <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {isOpen && (
                    <div className="pl-4 space-y-1 mb-1">
                      {category.subLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-3 py-2 text-sm text-[#6B7280] hover:bg-[#F3EDE3] hover:text-[#2C4A3E] rounded-lg transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
            <Link
              href="/shop"
              className="block px-3 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#F3EDE3] hover:text-[#2C4A3E] rounded-lg transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Alle producten
            </Link>
            <div className="border-t border-[#E8E2D9] my-2" />
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#F3EDE3] hover:text-[#2C4A3E] rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/shop"
                className="block w-full text-center bg-[#2C4A3E] text-white text-sm font-medium px-4 py-3 rounded-xl hover:bg-[#3D6456] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Bekijk alle producten
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
