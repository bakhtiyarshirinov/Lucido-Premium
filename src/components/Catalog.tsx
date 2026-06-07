'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView, LayoutGroup } from 'framer-motion'
import { products, type Category } from '@/data/products'

type Filter = 'all' | Category

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Hamısı' },
  { value: 'ayaqqabi', label: 'Ayaqqabı' },
  { value: 'geyim', label: 'Geyim' },
  { value: 'aksessuarlar', label: 'Aksessuarlar' },
]

const brandColors: Record<string, string> = {
  'Loro Piana': '#8fa37a',
  'Hermès': '#d4824a',
  'Emporio Armani': '#7a8fa3',
  'Billionaire': '#a37a8f',
  'Brioni': '#7a9aa3',
}

export default function Catalog() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filtered =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.category === activeFilter)

  return (
    <section className="py-20 md:py-28 bg-black" id="kataloq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14"
        >
          <div>
            <p className="text-gold text-[10px] tracking-widest uppercase font-sans font-medium mb-4">
              Seçilmiş məhsullar
            </p>
            <h2 className="section-heading">Kataloq</h2>
          </div>

          {/* Filter tabs — horizontal scroll on mobile */}
          <LayoutGroup>
            <div className="overflow-x-auto scrollbar-none -mx-4 sm:mx-0 px-4 sm:px-0">
              <div className="flex items-center gap-0 border border-border w-max sm:w-auto">
                {filters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setActiveFilter(f.value)}
                    className="relative px-5 py-0 text-[10px] tracking-widest uppercase font-sans font-medium transition-colors duration-200 focus:outline-none whitespace-nowrap min-h-[44px]"
                    style={{
                      color: activeFilter === f.value ? '#000' : '#888',
                    }}
                  >
                    {activeFilter === f.value && (
                      <motion.div
                        layoutId="filter-bg"
                        className="absolute inset-0 bg-gold"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </LayoutGroup>
        </motion.div>

        {/* Product grid — 1 col mobile, 2 col tablet, 3 col desktop */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-32 text-center text-text-muted font-serif text-2xl">
            Məhsul tapılmadı
          </div>
        )}
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: (typeof products)[0] }) {
  const accentColor = brandColors[product.brand] || '#C9A84C'

  return (
    <motion.article
      className="group bg-dark-surface flex flex-col cursor-pointer overflow-hidden"
      whileHover={{ backgroundColor: '#111111' }}
      transition={{ duration: 0.2 }}
    >
      {/* Image area — fixed 280px on mobile, square on larger */}
      <div
        className="relative overflow-hidden bg-[#111] flex items-center justify-center"
        style={{ height: '280px' }}
      >
        {/* Decorative glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-1/2 h-1/2 opacity-10"
            style={{
              background: `radial-gradient(ellipse, ${accentColor} 0%, transparent 70%)`,
            }}
          />
        </div>

        {/* Brand monogram */}
        <div className="relative z-10 text-center px-8">
          <p
            className="font-serif text-6xl font-light opacity-20"
            style={{ color: accentColor }}
          >
            {product.brand.charAt(0)}
          </p>
        </div>

        {/* Hover overlay with CTA */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
        >
          <a
            href={`https://wa.me/994501234567?text=Salam, ${product.name} (${product.brand}) haqqında məlumat almaq istəyirəm`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold text-gold text-[10px] tracking-widest uppercase font-sans font-semibold px-6 min-h-[44px] flex items-center hover:bg-gold hover:text-black transition-all duration-200"
          >
            Əlaqə
          </a>
        </motion.div>

        {/* Gold underline on hover */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ backgroundColor: '#C9A84C' }}
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Card info */}
      <div className="p-5 sm:p-6 flex flex-col gap-2 border-t border-border group-hover:border-[#333] transition-colors">
        <span
          className="text-[10px] tracking-widest uppercase font-sans font-medium"
          style={{ color: accentColor }}
        >
          {product.brand}
        </span>
        <h3 className="font-serif text-xl font-light text-white group-hover:text-gold/90 transition-colors duration-300">
          {product.name}
        </h3>
        <a
          href={`https://wa.me/994501234567?text=Salam, ${product.name} (${product.brand}) haqqında məlumat almaq istəyirəm`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 text-[10px] tracking-widest uppercase font-sans text-text-muted hover:text-gold transition-colors duration-200 flex items-center gap-2 min-h-[44px]"
        >
          Qiymət üçün əlaqə
          <svg
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M3 12h18" />
          </svg>
        </a>
      </div>
    </motion.article>
  )
}
