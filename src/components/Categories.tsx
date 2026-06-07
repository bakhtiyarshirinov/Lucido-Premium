'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const categories = [
  {
    name: 'Ayaqqabı',
    nameEn: 'Footwear',
    count: '3 məhsul',
    href: '#kataloq',
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <path d="M3 17c0 0 2-1 5-1s7 2 9 1c2-1 4-3 4-3V9c0-1-1-2-2-2s-3 1-4 1-3-1-5-1-5 1-5 1L3 17z" />
        <path d="M3 17l1-3" />
      </svg>
    ),
  },
  {
    name: 'Geyim',
    nameEn: 'Clothing',
    count: '6 məhsul',
    href: '#kataloq',
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <path d="M6 2L2 7l4 2v11a1 1 0 001 1h10a1 1 0 001-1V9l4-2-4-5-3 3a3 3 0 01-6 0L6 2z" />
      </svg>
    ),
  },
  {
    name: 'Aksessuarlar',
    nameEn: 'Accessories',
    count: '12 məhsul',
    href: '#kataloq',
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
  },
]

export default function Categories() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-dark" id="kateqoriyalar">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-10 md:mb-16"
        >
          <p className="text-gold text-[10px] tracking-widest uppercase font-sans font-medium mb-4">
            Kolleksiya
          </p>
          <h2 className="section-heading">Kateqoriyalar</h2>
        </motion.div>

        {/* Grid — 1 col mobile, 3 col md+ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.name}
              href={cat.href}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ backgroundColor: '#0f0f0f' }}
              className="group relative flex flex-row md:flex-col justify-between items-center md:items-start p-6 sm:p-8 md:p-14 bg-dark-surface cursor-pointer overflow-hidden gap-6 md:gap-0"
            >
              {/* Hover gold left border */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-px bg-gold"
                initial={{ scaleY: 0 }}
                whileHover={{ scaleY: 1 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: 'top' }}
              />

              {/* Icon + text */}
              <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-0 flex-1">
                <div className="text-text-muted group-hover:text-gold transition-colors duration-300 md:mb-8 shrink-0">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-white group-hover:text-gold transition-colors duration-300 mb-1">
                    {cat.name}
                  </h3>
                  <p className="font-sans text-xs text-text-muted tracking-widest uppercase">
                    {cat.nameEn}
                  </p>
                </div>
              </div>

              {/* Count + arrow */}
              <div className="flex items-center gap-3 md:mt-12 shrink-0">
                <span className="text-xs text-text-muted font-sans tracking-wide hidden sm:block">
                  {cat.count}
                </span>
                <motion.span
                  className="text-gold"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut', delay: i * 0.3 }}
                >
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M3 12h18" />
                  </svg>
                </motion.span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
