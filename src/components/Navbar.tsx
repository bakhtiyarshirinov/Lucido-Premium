'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'

const navLinks = [
  { label: 'Kataloq', href: '#kataloq' },
  { label: 'Brendlər', href: '#brendler' },
  { label: 'Haqqımızda', href: '#haqqimizda' },
  { label: 'Əlaqə', href: '#elaqe' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: `rgba(10,10,10,0)` }}
      >
        <motion.div
          className="absolute inset-0 backdrop-blur-md border-b border-transparent"
          style={{
            opacity: bgOpacity,
            backgroundColor: 'rgba(10,10,10,0.92)',
            borderColor: 'rgba(42,42,42,1)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between px-5 md:px-12 h-16 md:h-20">
          {/* Logo */}
          <a
            href="/"
            className="flex flex-col items-start gap-0.5 min-h-0"
            style={{ minHeight: 'unset' }}
          >
            <span
              className="text-white font-sans font-black text-base md:text-xl leading-none select-none"
              style={{ letterSpacing: '0.3em', fontWeight: 800 }}
            >
              LUCIDO
            </span>
            <span className="text-[8px] tracking-widest text-text-muted font-sans font-light uppercase">
              Premium
            </span>
          </a>

          {/* Desktop nav — hidden on mobile */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-text-muted hover:text-white transition-colors duration-300 text-xs tracking-widest uppercase font-sans font-medium"
                style={{ minHeight: 'unset' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side controls */}
          <div className="flex items-center gap-2">
            {/* WhatsApp — icon only on mobile, full button on desktop */}
            <a
              href="https://wa.me/994501234567"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="md:hidden flex items-center justify-center w-11 h-11 border border-gold/60 text-gold hover:bg-gold hover:text-black transition-all duration-200"
            >
              <WhatsAppIcon size={16} />
            </a>
            <a
              href="https://wa.me/994501234567"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 px-5 py-2 text-[10px] tracking-widest uppercase font-sans font-semibold h-11"
            >
              <WhatsAppIcon size={14} />
              WhatsApp
            </a>

            {/* Hamburger — mobile only */}
            <button
              className="md:hidden flex flex-col justify-center gap-[5px] w-11 h-11 items-center"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Menyu bağla' : 'Menyu aç'}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-5 h-px bg-white origin-center"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
                className="block w-5 h-px bg-white"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-5 h-px bg-white origin-center"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center"
          >
            {/* Italian stripe top */}
            <div className="absolute top-0 left-0 right-0 flex h-0.5">
              <div className="flex-1" style={{ backgroundColor: '#009246' }} />
              <div className="flex-1" style={{ backgroundColor: '#ffffff' }} />
              <div className="flex-1" style={{ backgroundColor: '#ce2b37' }} />
            </div>

            <nav className="flex flex-col items-center gap-8 px-8 w-full">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ delay: i * 0.07, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-4xl font-light text-white hover:text-gold transition-colors duration-300 min-h-[56px] flex items-center"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="https://wa.me/994501234567"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.32, duration: 0.4 }}
                className="mt-4 flex items-center gap-3 border border-gold text-gold px-10 h-14 text-xs tracking-widest uppercase font-sans font-semibold hover:bg-gold hover:text-black transition-all duration-300"
              >
                <WhatsAppIcon size={14} />
                WhatsApp ilə əlaqə
              </motion.a>
            </nav>

            {/* Bottom location */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 text-text-muted text-[10px] tracking-widest uppercase font-sans"
            >
              Bakı · Azərbaycan
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
