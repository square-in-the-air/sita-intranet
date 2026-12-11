'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export type NavLink = { label: string; href: string }

// Client component so it can highlight the page you're on
export function HeaderNav({ navLinks }: { navLinks: NavLink[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  // True when the links don't all fit on one row, so the hamburger is used instead
  const [collapsed, setCollapsed] = useState(false)
  const probeRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)

  // On wide screens, only use the hamburger when every link can't be shown in full.
  // The hidden probe is an always-inline copy of the links, so we can measure how
  // much room they need whatever the menu contains.
  useLayoutEffect(() => {
    const probe = probeRef.current
    const wrapper = navRef.current?.parentElement
    if (!probe || !wrapper) return

    const measure = () => {
      const gap = parseFloat(getComputedStyle(wrapper).columnGap) || 0
      const others = Array.from(wrapper.children).filter(
        (el) => el !== navRef.current && el !== probe && el !== wrapper.querySelector('.header__toggle'),
      )
      const used = others.reduce((sum, el) => sum + (el as HTMLElement).offsetWidth, 0)
      const available = wrapper.clientWidth - used - gap * others.length
      setCollapsed(probe.scrollWidth > available)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(wrapper)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [navLinks])

  // Close the mobile menu after navigating
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <button
        type="button"
        className={`header__toggle${collapsed ? ' header__toggle--collapsed' : ''}${open ? ' header__toggle--open' : ''}`}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="header-nav"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="header__toggle-bar" />
        <span className="header__toggle-bar" />
        <span className="header__toggle-bar" />
      </button>
      <nav
        id="header-nav"
        ref={navRef}
        className={`header__nav${collapsed ? ' header__nav--collapsed' : ''}${open ? ' header__nav--open' : ''}`}
        aria-label="Main"
      >
      {navLinks.map((link) => {
        const active = isActive(link.href)
        return (
          <Link
            key={`${link.href}-${link.label}`}
            href={link.href}
            className={`header__link${active ? ' header__link--active' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            {link.label}
          </Link>
        )
      })}
      {/* Different part of the app (Payload), so a plain link rather than next/link */}
      <a href="/admin/login" className="header__link header__link--login">
        Login
      </a>
      </nav>
      {/* Invisible, always-inline copy of the links used only to measure their width */}
      <div ref={probeRef} className="header__probe" aria-hidden="true">
        {navLinks.map((link) => (
          <span key={`${link.href}-${link.label}`} className="header__link">
            {link.label}
          </span>
        ))}
        <span className="header__link header__link--login">Login</span>
      </div>
    </>
  )
}
